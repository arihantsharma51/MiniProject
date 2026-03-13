import React from "react";
import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Finance</h2>

        <ul>
          <li>Dashboard</li>
          <li>Transactions</li>
          <li>Analytics</li>
          <li>Budget</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">

        {/* Navbar */}
        <div className="navbar">
          <h2>Dashboard</h2>
          <div className="profile">👤 Ritik</div>
        </div>

        {/* Stats Cards */}
        <div className="cards">

          <div className="card">
            <h3>Total Balance</h3>
            <p>$12,540</p>
          </div>

          <div className="card">
            <h3>Income</h3>
            <p>$8,200</p>
          </div>

          <div className="card">
            <h3>Expenses</h3>
            <p>$3,100</p>
          </div>

          <div className="card">
            <h3>Savings</h3>
            <p>$1,240</p>
          </div>

        </div>

        {/* Recent Transactions */}
        <div className="transactions">

          <h3>Recent Transactions</h3>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Netflix</td>
                <td>12 Mar</td>
                <td>$20</td>
                <td>Completed</td>
              </tr>

              <tr>
                <td>Salary</td>
                <td>10 Mar</td>
                <td>$3000</td>
                <td>Received</td>
              </tr>

              <tr>
                <td>Amazon</td>
                <td>9 Mar</td>
                <td>$120</td>
                <td>Completed</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;