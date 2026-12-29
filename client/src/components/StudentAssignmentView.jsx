import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL, resolveFileUrl } from "../lib/api";
import { File, Download, Calendar } from "lucide-react";
import useAuthStore from "@/store/authStore";

const StudentAssignmentView = ({ updatePendingAssignmentsCount }) => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { profile } = useAuthStore();
  const [grade, setGrade] = useState(null);
  const [submissionStates, setSubmissionStates] = useState({});

  useEffect(() => {
    fetchAssignments();

    getAssignmentGrade();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${API_BASE_URL}/api/assignments/student`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const initialSubmissionStates = {};
      let pendingCount = 0;
      response.data.forEach((assignment) => {
        const submitted =
          assignment.submissions?.some((sub) => sub.student === profile?._id) ||
          false;
        initialSubmissionStates[assignment._id] = submitted;
        if (!submitted) {
          pendingCount++;
        }
      });
      setAssignments(response.data);
      setSubmissionStates(initialSubmissionStates);
      updatePendingAssignmentsCount(pendingCount);
    } catch (error) {
      setError("Failed to fetch assignments:", error);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getAssignmentGrade = async () => {
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/assignments/grades/${profile?._id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setGrade(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching grades:", error);
    }
  };
  const handleAssignmentSubmit = async (assignmentId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        `${API_BASE_URL}/api/assignments/${assignmentId}/submit`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      alert("Assignment submitted successfully");
      setSubmissionStates((prevStates) => ({
        ...prevStates,
        [assignmentId]: true,
      }));
      fetchAssignments(); // Refresh the assignments list
    } catch (error) {
      console.error(error);
      alert("Failed to submit assignment");
    }
  };
  if (loading) return <div>Loading assignments...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  // console.log("hello", assignments);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {assignments.map((assignment) => {
          const gradeObj = (grade || []).find(
            (g) => g.assignmentId === assignment._id
          );
          return (
            <div
              key={assignment._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-lg text-gray-900">
                  {assignment.title}
                </h3>
                <span className="text-sm text-gray-500">
                  {assignment.subject}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">
                {assignment.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Calendar size={16} />
                <span>
                  Due: {new Date(assignment.dueDate).toLocaleDateString()}
                </span>

                <span>
                  {gradeObj?.grade ? (
                    <span className="text-black font-semibold">
                      Grade: {gradeObj.grade}
                    </span>
                  ) : (
                    <span className="text-gray-400">Not graded yet</span>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  By: {assignment.teacher?.name || "Department Faculty"}
                </span>

                {/* Upload Input */}

                <input
                  type="file"
                  id={`file-${assignment._id}`}
                  className="hidden"
                  onChange={(e) =>
                    handleAssignmentSubmit(assignment._id, e.target.files[0])
                  }
                />

                <label
                  htmlFor={`file-${assignment._id}`}
                  className={`bg-gray-700 text-white rounded-lg px-3 py-1.5 cursor-pointer hover:bg-gray-600 transition-colors ${
                    submissionStates[assignment._id]
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  disabled={submissionStates[assignment._id]}
                >
                  {submissionStates[assignment._id] ? "Submitted" : "Submit"}
                </label>

                <a
                  href={resolveFileUrl(assignment.fileUrl)}
                  download
                  className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Download size={16} />
                  <span className="text-sm font-medium">Download</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssignmentView;
