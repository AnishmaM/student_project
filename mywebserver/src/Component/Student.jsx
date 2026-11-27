import axios from "axios";
import { useEffect, useState } from "react";
function Student() {
  const [studentid, setId] = useState("");
  const [studentname, setName] = useState("");
  const [studentaddress, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [students, setUsers] = useState([]);
  useEffect(() => {    (async () => await Load())();
  }, []);
  async function Load() {
    try {
      const result = await axios.get("http://localhost:8081/api/v1/student/getAll");
      setUsers(result.data);
      console.log(result.data);
    } catch (err) {
      console.error("Error fetching students:", err);
      alert("Failed to load student data.");
    }
  }
  async function save(event) {
    event.preventDefault();
    if (!studentname || !studentaddress || !mobile) {
      alert("Please fill all fields.");
      return;
    }
    try {
      await axios.post("http://localhost:8081/api/v1/student/save", {
        studentname,
        studentaddress,
        mobile,
      });
      alert("Student Registration Successfully");
      setId("");
      setName("");
      setAddress("");
      setMobile("");
      Load();
    } catch (err) {
      console.error(err);
      alert(err.response ? err.response.data.message : "Registration failed");
    }
  }
  async function editStudent(student) {
    setName(student.studentname);
    setAddress(student.studentaddress);
    setMobile(student.mobile);
    setId(student._id);
  }
  async function DeleteStudent(studentid) {
    try {
      await axios.delete('http://localhost:8081/api/v1/student/delete/${studentid}');
      alert("Student deleted Successfully");
      Load();
    } catch (err) {
      console.error(err);
      alert("Deletion failed");
    }
  }
  async function update(event) {
    event.preventDefault();
    if (!studentid) {
      alert("Select a student to update.");
      return;
    }
    try {
      await axios.put('http://localhost:8081/api/v1/student/edit/${studentid}', {
        studentname,
        studentaddress,
        mobile,
      });
      alert("Registration Updated Successfully");
      setId("");
      setName("");
      setAddress("");
      setMobile("");
      Load();
    } catch (err) {
      console.error(err);
      alert(err.response ? err.response.data.message : "Update failed");
    }
  }
  return (
    <div>
      <h1>Student Details</h1>
      <div className="container mt-4">
        {/* Form Section */}
        <form>
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              className="form-control"
              id="studentname"
              value={studentname}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Student Address</label>
            <input
              type="text"
              className="form-control"
              id="studentaddress"
              value={studentaddress}
              onChange={(event) => setAddress(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Mobile</label>
            <input
              type="text"
              className="form-control"
              id="mobile"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
            />
          </div>
          <div>
            <button className="btn btn-primary mt-4" onClick={save}>
              Register
            </button>
            <button className="btn btn-warning mt-4" onClick={update}>
              Update
            </button>
          </div>
        </form>
      </div>
      <br />
      {/* Table Section */}
      <table className="table table-dark" style={{ margin: "auto" }}>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Student Address</th>
            <th>Student Mobile</th>
            <th>Option</th>
          </tr>
        </thead>
        {students.map((student) => (
          <tbody key={student._id}>
            <tr>
              <td>{student.studentname}</td>
              <td>{student.studentaddress}</td>
              <td>{student.mobile}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => DeleteStudent(student._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
}

export default Student;