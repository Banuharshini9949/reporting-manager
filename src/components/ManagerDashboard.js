import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Table,
  Button,
  Form,
  Row,
  Col,
  Badge,
  Modal,
} from "react-bootstrap";

function ManagerDashboard() {
  const [data, setData] = useState([
    {
      id: 1,
      name: "John Doe",
      department: "India",
      expenseTitle: "Client Dinner",
      amount: 4500,
      status: "Approved",
      date: "2025-10-12",
      comments: "",
    },
    {
      id: 2,
      name: "Emily Davis",
      department: "UK",
      expenseTitle: "Software Subscription",
      amount: 5000,
      status: "Pending",
      date: "2025-10-14",
      comments: "",
    },
    {
      id: 3,
      name: "Rahul Mehta",
      department: "US",
      expenseTitle: "Laptop Repair",
      amount: 12000,
      status: "Rejected",
      date: "2025-10-15",
      comments: "",
    },
  ]);

  const [filters, setFilters] = useState({
    department: "",
    status: "",
    fromDate: "",
    toDate: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [comment, setComment] = useState("");

  // Filter logic
  const filteredData = data.filter((row) => {
    const matchDept =
      !filters.department || row.department === filters.department;
    const matchStatus = !filters.status || row.status === filters.status;
    const matchFromDate =
      !filters.fromDate || new Date(row.date) >= new Date(filters.fromDate);
    const matchToDate =
      !filters.toDate || new Date(row.date) <= new Date(filters.toDate);
    return matchDept && matchStatus && matchFromDate && matchToDate;
  });

  // Status change
  const handleStatusChange = (id, newStatus) => {
    setData((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status: newStatus } : row
      )
    );
  };

  // Request Info modal open
  const handleRequestInfo = (item) => {
    setCurrentRequest(item);
    setComment("");
    setShowModal(true);
  };

  // Request Info submit
  const handleSubmitComment = () => {
    setData((prev) =>
      prev.map((row) =>
        row.id === currentRequest.id
          ? { ...row, comments: comment, status: "Pending Info" }
          : row
      )
    );
    setShowModal(false);
  };

  // Export PDF
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Team Expense Report", 14, 15);

    autoTable(doc, {
      startY: 25,
      head: [["ID", "Name", "Region", "Expense Title", "Amount", "Status", "Date"]],
      body: filteredData.map((item) => [
        item.id,
        item.name,
        item.department,
        item.expenseTitle,
        `₹${item.amount}`,
        item.status,
        item.date,
      ]),
      styles: { fontSize: 11, cellPadding: 4 },
      headStyles: { fillColor: [13, 110, 253] },
    });

    doc.save("Team_Expense_Report.pdf");
  };

  return (
    <div className="main-content">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Team Expense Requests</h2>
        <Button variant="primary" onClick={handleExportPDF}>
          Export to PDF
        </Button>
      </div>

      {/* Filters */}
      <div className="filters-section mb-4">
        <Form>
          <Row className="g-3 align-items-end">
            <Col md={3}>
              <Form.Label>Region</Form.Label>
              <Form.Select
                value={filters.department}
                onChange={(e) =>
                  setFilters({ ...filters, department: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="India">India</option>
                <option value="UK">UK</option>
                <option value="US">US</option>
              </Form.Select>
            </Col>

            <Col md={3}>
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={filters.status}
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value })
                }
              >
                <option value="">All</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
                <option value="Pending Info">Pending Info</option>
              </Form.Select>
            </Col>

            <Col md={2}>
              <Form.Label>From Date</Form.Label>
              <Form.Control
                type="date"
                value={filters.fromDate}
                onChange={(e) =>
                  setFilters({ ...filters, fromDate: e.target.value })
                }
              />
            </Col>

            <Col md={2}>
              <Form.Label>To Date</Form.Label>
              <Form.Control
                type="date"
                value={filters.toDate}
                onChange={(e) =>
                  setFilters({ ...filters, toDate: e.target.value })
                }
              />
            </Col>
          </Row>
        </Form>
      </div>

      {/* Table */}
      <div className="table-responsive bg-white p-3 rounded shadow-sm">
        <Table hover bordered className="align-middle">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Expense Title</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.expenseTitle}</td>
                  <td>{item.date}</td>
                  <td>₹{item.amount}</td>
                  <td>
                    <Badge
                      bg={
                        item.status === "Approved"
                          ? "success"
                          : item.status === "Pending"
                          ? "warning"
                          : item.status === "Rejected"
                          ? "danger"
                          : "secondary"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => handleStatusChange(item.id, "Approved")}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleStatusChange(item.id, "Rejected")}
                      >
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleRequestInfo(item)}
                      >
                        Request Info
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>

      {/* Request Info Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Request More Information</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Comment for {currentRequest?.name}</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter your comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitComment}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default ManagerDashboard;
