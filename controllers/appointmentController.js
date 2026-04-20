const db = require("../config/db");

//  CREATE
exports.createAppointment = (req, res) => {
  const data = req.body;

  const today = new Date().toISOString().split("T")[0];

  if (data.appointment_date < today) {
    return res.status(400).json({
      message: "Appointment date cannot be in the past"
    });
  }

  const query = "INSERT INTO Technician_Appointment SET ?";

  db.query(query, data, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Appointment Created ✅" });
  });
};

//  READ ALL
exports.getAppointments = (req, res) => {
  db.query("SELECT * FROM Technician_Appointment", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

//  READ ONE
exports.getSingle = (req, res) => {
  db.query(
    "SELECT * FROM Technician_Appointment WHERE appointment_id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
};

//  UPDATE
exports.updateAppointment = (req, res) => {
  const data = req.body;

  db.query(
    "UPDATE Technician_Appointment SET ? WHERE appointment_id=?",
    [data, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated Successfully ✅" });
    }
  );
};

//  DELETE
exports.deleteAppointment = (req, res) => {
  db.query(
    "DELETE FROM Technician_Appointment WHERE appointment_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted Successfully ❌" });
    }
  );
};