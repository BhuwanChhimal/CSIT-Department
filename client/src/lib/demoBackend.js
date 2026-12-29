// A small in-browser backend used only for the static GitHub Pages demo build.
// It mirrors the Express API routes closely enough for every screen in the app
// to work without a server. All data lives in localStorage on the visitor's
// device and can be reset from the login page.

import { DEMO_STORAGE_KEY, DEMO_SUBJECTS, createDemoSeed } from "../data/demoData";
import {
  PredictionValidationError,
  getMarksPredictorMetadata,
  predictMarks,
} from "./marksPredictor";
import {
  PlagiarismAnalysisError,
  analyzeTextPair,
  buildAssignmentPlagiarismReport,
  buildSubmissionExtraction,
  validateManualComparisonInput,
} from "./plagiarism";

let dbCache = null;

const isBrowser = typeof window !== "undefined" && typeof localStorage !== "undefined";

export function resetDemoData() {
  if (isBrowser) {
    localStorage.removeItem(DEMO_STORAGE_KEY);
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
  }
  dbCache = null;
}

const isValidDb = (value) =>
  value &&
  Array.isArray(value.users) &&
  Array.isArray(value.notices) &&
  Array.isArray(value.assignments) &&
  Array.isArray(value.attendance);

const loadDb = () => {
  if (dbCache) return dbCache;
  if (isBrowser) {
    try {
      const raw = localStorage.getItem(DEMO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isValidDb(parsed)) {
          dbCache = parsed;
          return dbCache;
        }
      }
    } catch {
      // Unreadable or outdated demo data is discarded and re-seeded below.
    }
  }
  dbCache = createDemoSeed();
  persistDb();
  return dbCache;
};

const persistDb = () => {
  if (!isBrowser || !dbCache) return;
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(dbCache));
  } catch {
    throw new Error(
      "Demo browser storage is full. Clear the demo data from the login page or remove large uploads."
    );
  }
};

const ok = (config, data, status = 200) => ({
  data,
  status,
  statusText: "OK",
  headers: {},
  config,
  request: {},
});

const fail = (config, status, message, extra = {}) => {
  const error = new Error(message);
  error.isAxiosError = true;
  error.config = config;
  error.response = {
    data: { message, ...extra },
    status,
    statusText: "Error",
    headers: {},
    config,
    request: {},
  };
  throw error;
};

const genId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

const isUploadedFile = (value) =>
  typeof File !== "undefined" && value instanceof File;

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });

const extractTextFromUpload = async (file) => {
  if (!isUploadedFile(file)) return "";
  const isPlainText =
    (file.type || "").startsWith("text/") ||
    /\.(txt|md|markdown|csv|json|xml|html?|css|scss|js|jsx|ts|tsx|py|java|c|cpp|cc|h|sql)$/i.test(
      file.name || ""
    );
  if (!isPlainText) return "";
  try {
    return await file.text();
  } catch {
    return "";
  }
};

const parseRequestBody = async (config) => {
  const raw = config.data;
  if (raw === undefined || raw === null || raw === "") return {};

  if (typeof FormData !== "undefined" && raw instanceof FormData) {
    const body = {};
    for (const [key, value] of raw.entries()) {
      body[key] = value;
    }
    return body;
  }

  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }

  if (typeof raw === "object") return raw;
  return {};
};

const getAuthHeader = (config) => {
  const headers = config.headers || {};
  if (typeof headers.get === "function") {
    return headers.get("Authorization") || headers.get("authorization");
  }
  return headers.Authorization || headers.authorization;
};

const getAuthUser = (config, db) => {
  const authHeader = getAuthHeader(config);
  if (!authHeader || !String(authHeader).startsWith("Bearer ")) return null;
  const token = String(authHeader).slice(7).trim();
  if (!token.startsWith("demo-token:")) return null;
  const userId = token.slice("demo-token:".length);
  return db.users.find((user) => user._id === userId) || null;
};

const requireAuth = (config, db) => {
  const user = getAuthUser(config, db);
  if (!user) fail(config, 401, "Not authorized. Please sign in again.");
  return user;
};

const requireTeacher = (config, db) => {
  const user = requireAuth(config, db);
  if (user.role !== "teacher") fail(config, 403, "Access denied. Teachers only.");
  return user;
};

const requireAdmin = (config, db) => {
  const user = requireAuth(config, db);
  if (user.role !== "admin") fail(config, 403, "Access denied. Admins only.");
  return user;
};

const subjectsBySemester = () => {
  const grouped = {};
  DEMO_SUBJECTS.forEach((subject) => {
    if (!grouped[subject.semester]) grouped[subject.semester] = [];
    grouped[subject.semester].push(subject);
  });
  Object.values(grouped).forEach((list) =>
    list.sort((a, b) => a.code.localeCompare(b.code))
  );
  return grouped;
};

const populateSubmission = (submission, db) => {
  const student = db.users.find((user) => user._id === submission.student);
  return {
    _id: submission._id,
    student: student
      ? { _id: student._id, name: student.name, email: student.email }
      : { _id: submission.student, name: "Unknown Student", email: "" },
    fileUrl: submission.fileUrl,
    fileName: submission.fileName,
    fileType: submission.fileType,
    fileSize: submission.fileSize,
    submittedAt: submission.submittedAt,
    grade: submission.grade ?? null,
  };
};

const routeRequest = async (method, path, query, config, db) => {
  // ---------- Auth ----------
  if (method === "POST" && path === "/api/auth/register") {
    const body = await parseRequestBody(config);
    const { name, email, password, role } = body;
    if (!name || !email || !password || !role) {
      fail(config, 400, "All fields are required");
    }
    if (!["student", "teacher", "admin"].includes(role)) {
      fail(config, 400, "Invalid role specified");
    }
    if (db.users.some((user) => user.email.toLowerCase() === String(email).toLowerCase())) {
      fail(config, 400, "Email already exists");
    }
    const newUser = {
      _id: genId("u"),
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      password: String(password),
      role,
      isApproved: false,
      subjects: [],
      createdAt: new Date().toISOString(),
    };
    db.users.push(newUser);
    persistDb();
    return ok(
      config,
      {
        message: "Registration successful",
        token: `demo-token:${newUser._id}`,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      201
    );
  }

  if (method === "POST" && path === "/api/auth/login") {
    const body = await parseRequestBody(config);
    const { email, password } = body;
    if (!email || !password) fail(config, 400, "Email and password required");
    const user = db.users.find(
      (item) => item.email.toLowerCase() === String(email).trim().toLowerCase()
    );
    if (!user || user.password !== password) {
      fail(config, 401, "Invalid email or password");
    }
    return ok(config, {
      message: "Login successful",
      token: `demo-token:${user._id}`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  }

  if (method === "GET" && path === "/api/auth/profile") {
    const user = requireAuth(config, db);
    return ok(config, sanitizeUser(user));
  }

  // ---------- Subjects ----------
  if (method === "GET" && path === "/api/subjects/all") {
    return ok(config, { success: true, data: subjectsBySemester() });
  }

  const semesterMatch = path.match(/^\/api\/subjects\/semester\/(\d+)$/);
  if (method === "GET" && semesterMatch) {
    const semester = Number(semesterMatch[1]);
    if (semester < 1 || semester > 8) {
      fail(config, 400, "Semester must be between 1 and 8");
    }
    const subjects = DEMO_SUBJECTS.filter(
      (subject) => subject.semester === semester
    ).sort((a, b) => a.code.localeCompare(b.code));
    return ok(config, {
      success: true,
      semester,
      count: subjects.length,
      data: subjects,
    });
  }

  const subjectMatch = path.match(/^\/api\/subjects\/([^/]+)$/);
  if (method === "GET" && subjectMatch && subjectMatch[1] !== "all") {
    const subject = DEMO_SUBJECTS.find(
      (item) => item._id === subjectMatch[1] || item.code === subjectMatch[1]
    );
    if (!subject) fail(config, 404, "Subject not found");
    return ok(config, { success: true, data: subject });
  }

  // ---------- Notices ----------
  if (method === "GET" && path === "/api/notices") {
    const notices = [...db.notices].sort(
      (left, right) => new Date(right.date) - new Date(left.date)
    );
    return ok(config, notices);
  }

  if (method === "POST" && path === "/api/notices") {
    requireAdmin(config, db);
    const body = await parseRequestBody(config);
    if (!body.title || !body.description) {
      fail(config, 400, "Title and description are required.");
    }
    const notice = {
      _id: genId("notice"),
      title: String(body.title).trim(),
      description: String(body.description).trim(),
      category: body.category || "General",
      type: body.type || "Notice",
      date: body.date ? new Date(body.date).toISOString() : new Date().toISOString(),
      pinned: body.pinned === true || body.pinned === "true",
      readMoreLink: body.readMoreLink || "",
      views: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (isUploadedFile(body.file)) {
      if (body.file.size > 1024 * 1024) {
        fail(config, 413, "Demo uploads must be smaller than 1 MB.");
      }
      notice.fileUrl = await fileToDataUrl(body.file);
      notice.fileName = body.file.name;
      notice.fileType = body.file.type;
      notice.fileSize = body.file.size;
    }
    db.notices.unshift(notice);
    persistDb();
    return ok(config, { message: "Notice created successfully", notice }, 201);
  }

  const noticeMatch = path.match(/^\/api\/notices\/([^/]+)$/);
  if (noticeMatch) {
    const noticeId = noticeMatch[1];
    if (method === "GET") {
      const notice = db.notices.find((item) => item._id === noticeId);
      if (!notice) fail(config, 404, "Notice not found");
      notice.views = (notice.views || 0) + 1;
      persistDb();
      return ok(config, notice);
    }
    if (method === "DELETE") {
      requireAdmin(config, db);
      const index = db.notices.findIndex((item) => item._id === noticeId);
      if (index === -1) fail(config, 404, "Notice not found");
      db.notices.splice(index, 1);
      persistDb();
      return ok(config, { message: "Notice deleted successfully" });
    }
  }

  // ---------- Admin ----------
  if (method === "GET" && path === "/api/admin/students") {
    requireAuth(config, db);
    return ok(
      config,
      db.users.filter((user) => user.role === "student").map(sanitizeUser)
    );
  }

  if (method === "GET" && path === "/api/admin/teachers") {
    requireAuth(config, db);
    return ok(
      config,
      db.users.filter((user) => user.role === "teacher").map(sanitizeUser)
    );
  }

  if (method === "GET" && path === "/api/admin/pending-users") {
    requireAuth(config, db);
    const role = query.get("role");
    return ok(
      config,
      db.users
        .filter((user) => user.role === role && !user.isApproved)
        .map(sanitizeUser)
    );
  }

  const approveMatch = path.match(/^\/api\/admin\/approve-user\/([^/]+)$/);
  if (method === "PUT" && approveMatch) {
    requireAuth(config, db);
    const user = db.users.find((item) => item._id === approveMatch[1]);
    if (!user) fail(config, 404, "User not found");
    user.isApproved = true;
    persistDb();
    return ok(config, sanitizeUser(user));
  }

  const assignSubjectsMatch = path.match(/^\/api\/admin\/assign-subjects\/([^/]+)$/);
  if (method === "PUT" && assignSubjectsMatch) {
    requireAuth(config, db);
    const user = db.users.find((item) => item._id === assignSubjectsMatch[1]);
    if (!user) fail(config, 404, "User not found");
    const body = await parseRequestBody(config);
    user.subjects = Array.isArray(body.subjects) ? body.subjects : [];
    persistDb();
    return ok(config, sanitizeUser(user));
  }

  // ---------- Assignments ----------
  if (method === "POST" && path === "/api/assignments/upload") {
    const teacher = requireTeacher(config, db);
    const body = await parseRequestBody(config);
    if (!isUploadedFile(body.file)) {
      fail(config, 400, "Please upload a file");
    }
    if (body.file.size > 1024 * 1024) {
      fail(config, 413, "Demo uploads must be smaller than 1 MB.");
    }
    const fileUrl = await fileToDataUrl(body.file);
    const dueDate = body.dueDate ? new Date(body.dueDate) : new Date(Date.now() + 7 * 86400000);
    const assignment = {
      _id: genId("a"),
      title: String(body.title || "").trim(),
      description: String(body.description || "").trim(),
      fileUrl,
      fileName: body.file.name,
      fileType: body.file.type || "application/octet-stream",
      fileSize: body.file.size,
      dueDate: Number.isNaN(dueDate.getTime()) ? new Date().toISOString() : dueDate.toISOString(),
      semester: Number(body.semester) || 1,
      subject: String(body.subject || "").trim(),
      teacher: teacher._id,
      createdAt: new Date().toISOString(),
      submissions: [],
    };
    db.assignments.unshift(assignment);
    persistDb();
    return ok(
      config,
      { message: "Assignment uploaded successfully", assignment },
      201
    );
  }

  if (method === "GET" && path === "/api/assignments/teacher") {
    const teacher = requireAuth(config, db);
    const assignments = db.assignments
      .filter((assignment) => assignment.teacher === teacher._id)
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
    return ok(config, assignments);
  }

  if (method === "GET" && path === "/api/assignments/student") {
    requireAuth(config, db);
    const assignments = [...db.assignments]
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
      .map((assignment) => {
        const teacher = db.users.find((user) => user._id === assignment.teacher);
        return {
          ...assignment,
          teacher: {
            _id: assignment.teacher,
            name: teacher?.name || "Unknown Teacher",
          },
          submissions: assignment.submissions.map((submission) => ({
            _id: submission._id,
            student: String(submission.student),
            grade: submission.grade ?? null,
            submittedAt: submission.submittedAt,
            fileUrl: submission.fileUrl,
            fileName: submission.fileName,
          })),
        };
      });
    return ok(config, assignments);
  }

  const gradesMatch = path.match(/^\/api\/assignments\/grades\/([^/]+)$/);
  if (method === "GET" && gradesMatch) {
    requireAuth(config, db);
    const studentId = gradesMatch[1];
    const grades = db.assignments
      .map((assignment) => {
        const submission = assignment.submissions.find(
          (item) => String(item.student) === String(studentId)
        );
        if (!submission) return null;
        return {
          assignmentId: assignment._id,
          title: assignment.title,
          grade: submission.grade || null,
        };
      })
      .filter(Boolean);
    return ok(config, grades);
  }

  const submissionsMatch = path.match(/^\/api\/assignments\/([^/]+)\/submissions$/);
  if (method === "GET" && submissionsMatch) {
    const teacher = requireAuth(config, db);
    const assignment = db.assignments.find(
      (item) => item._id === submissionsMatch[1]
    );
    if (!assignment) fail(config, 404, "Assignment not found");
    if (assignment.teacher !== teacher._id) {
      fail(config, 403, "Not authorized to view submissions for this assignment");
    }
    return ok(
      config,
      assignment.submissions.map((submission) =>
        populateSubmission(submission, db)
      )
    );
  }

  const submitMatch = path.match(/^\/api\/assignments\/([^/]+)\/submit$/);
  if (method === "POST" && submitMatch) {
    const student = requireAuth(config, db);
    const assignment = db.assignments.find(
      (item) => item._id === submitMatch[1]
    );
    if (!assignment) fail(config, 404, "Assignment not found");
    const body = await parseRequestBody(config);
    if (!isUploadedFile(body.file)) {
      fail(config, 400, "Please select a file to submit.");
    }
    if (body.file.size > 1024 * 1024) {
      fail(config, 413, "Demo uploads must be smaller than 1 MB.");
    }
    const fileUrl = await fileToDataUrl(body.file);
    const text = await extractTextFromUpload(body.file);
    assignment.submissions.push({
      _id: genId("s"),
      student: student._id,
      fileUrl,
      fileName: body.file.name,
      fileType: body.file.type || "application/octet-stream",
      fileSize: body.file.size,
      submittedAt: new Date().toISOString(),
      grade: null,
      text,
    });
    persistDb();
    return ok(config, { message: "Assignment submitted successfully" });
  }

  const gradeMatch = path.match(/^\/api\/assignments\/([^/]+)\/grade\/([^/]+)$/);
  if (method === "PUT" && gradeMatch) {
    requireTeacher(config, db);
    const assignment = db.assignments.find(
      (item) => item._id === gradeMatch[1]
    );
    if (!assignment) fail(config, 404, "Assignment not found");
    const submission = assignment.submissions.find(
      (item) => String(item.student) === String(gradeMatch[2])
    );
    if (!submission) fail(config, 404, "Submission not found");
    const body = await parseRequestBody(config);
    submission.grade = body.grade || null;
    persistDb();
    return ok(config, { success: true, grade: submission.grade });
  }

  const assignmentMatch = path.match(/^\/api\/assignments\/([^/]+)$/);
  if (method === "DELETE" && assignmentMatch) {
    requireTeacher(config, db);
    const index = db.assignments.findIndex(
      (item) => item._id === assignmentMatch[1]
    );
    if (index === -1) fail(config, 404, "Assignment not found");
    db.assignments.splice(index, 1);
    persistDb();
    return ok(config, { message: "Assignment deleted successfully" });
  }

  // ---------- Attendance ----------
  if (method === "POST" && path === "/api/attendance/mark") {
    const teacher = requireAuth(config, db);
    const body = await parseRequestBody(config);
    const { studentId, subject, date, status } = body;
    if (!studentId || !subject || !date || !status) {
      fail(config, 400, "Missing attendance fields");
    }
    let record = db.attendance.find(
      (item) =>
        String(item.studentId) === String(studentId) &&
        item.teacherId === teacher._id &&
        item.subject === subject &&
        item.date === date
    );
    if (record) {
      record.status = status;
    } else {
      record = {
        _id: genId("att"),
        studentId: String(studentId),
        teacherId: teacher._id,
        subject,
        date,
        status,
      };
      db.attendance.push(record);
    }
    persistDb();
    return ok(config, record);
  }

  if (method === "GET" && path === "/api/attendance/status") {
    requireAuth(config, db);
    const studentId = query.get("studentId");
    const subject = query.get("subject");
    const records = db.attendance.filter(
      (item) =>
        String(item.studentId) === String(studentId) &&
        (!subject || item.subject === subject)
    );
    return ok(config, records);
  }

  if (method === "GET" && path === "/api/attendance/teacher") {
    const teacher = requireAuth(config, db);
    const date = query.get("date");
    const records = db.attendance.filter(
      (item) =>
        String(item.teacherId) === String(teacher._id) &&
        (!date || item.date === date)
    );
    return ok(config, records);
  }

  // ---------- Marks predictor ----------
  if (method === "GET" && path === "/api/marks-predictor/metadata") {
    requireAuth(config, db);
    return ok(config, getMarksPredictorMetadata());
  }

  if (method === "POST" && path === "/api/marks-predictor/predict") {
    requireAuth(config, db);
    const body = await parseRequestBody(config);
    try {
      return ok(config, predictMarks(body));
    } catch (error) {
      if (error instanceof PredictionValidationError) {
        fail(config, error.statusCode, error.message, { errors: error.details });
      }
      throw error;
    }
  }

  // ---------- Plagiarism checker ----------
  const reportMatch = path.match(
    /^\/api\/plagiarism\/assignments\/([^/]+)\/report$/
  );
  if (method === "GET" && reportMatch) {
    const teacher = requireTeacher(config, db);
    const assignment = db.assignments.find(
      (item) => item._id === reportMatch[1]
    );
    if (!assignment) fail(config, 404, "Assignment not found.");
    if (assignment.teacher !== teacher._id) {
      fail(config, 403, "Not authorized to analyze submissions for this assignment.");
    }

    const submissions = assignment.submissions.map((submission) => {
      const student = db.users.find((user) => user._id === submission.student);
      const extraction = buildSubmissionExtraction(submission.text || "");
      return {
        submissionId:
          submission._id || `sub-${submission.student}`,
        student: {
          id: student?._id || null,
          name: student?.name || "Unknown Student",
          email: student?.email || "",
        },
        fileName: submission.fileName || "Unnamed submission",
        fileUrl: submission.fileUrl,
        extraction: {
          status: extraction.status,
          reason: extraction.reason,
          truncated: extraction.truncated || false,
        },
        text: extraction.text,
        wordCount: extraction.wordCount,
        characterCount: extraction.characterCount,
      };
    });

    const report = buildAssignmentPlagiarismReport({
      assignment,
      promptText: assignment.description || "",
      submissions,
    });
    return ok(config, report);
  }

  if (method === "POST" && path === "/api/plagiarism/compare") {
    requireTeacher(config, db);
    const body = await parseRequestBody(config);
    try {
      const { sourceText, referenceText, assignmentPromptText } =
        validateManualComparisonInput(body);
      const result = analyzeTextPair(sourceText, referenceText, {
        promptText: assignmentPromptText,
      });
      return ok(config, {
        ...result,
        promptApplied: Boolean(assignmentPromptText),
      });
    } catch (error) {
      if (error instanceof PlagiarismAnalysisError) {
        fail(config, error.statusCode, error.message, { errors: error.details });
      }
      throw error;
    }
  }

  fail(config, 404, `Demo API route not found: ${method} ${path}`);
};

export async function demoAdapter(config) {
  try {
    const db = loadDb();
    const method = String(config.method || "get").toUpperCase();
    const requestUrl = new URL(config.url || "/", "https://demo.local");
    if (config.params && typeof config.params === "object") {
      Object.entries(config.params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          requestUrl.searchParams.set(key, String(value));
        }
      });
    }
    let path = requestUrl.pathname;
    const apiIndex = path.indexOf("/api/");
    if (apiIndex > 0) path = path.slice(apiIndex);

    const response = await routeRequest(
      method,
      path,
      requestUrl.searchParams,
      config,
      db
    );
    return response;
  } catch (error) {
    if (error?.response) throw error;
    fail(config, 500, error?.message || "Demo request failed.");
  }
}
