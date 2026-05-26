import React from 'react';
import './Dashboard.css';
import CountUp from 'react-countup';

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
      <div className="statistics-container">
        
        <div className="statistics-grid">
          <div className="statistic-card">
            <span className="stat-title">Startups</span>
            <span className="stat-value">
              <CountUp start={0} end={98} duration={2.5} />
            </span>
          </div>
          <div className="statistic-card">
            <span className="stat-title">Investors</span>
            <span className="stat-value">
              <CountUp start={0} end={50} duration={2.5} />
            </span>
          </div>
          <div className="statistic-card">
            <span className="stat-title">Mentors</span>
            <span className="stat-value">
              <CountUp start={0} end={40} duration={2.5} />
            </span>
          </div>
        </div>

        {/* Second Row of Statistics */}
        <div className="statistics-grid">
          <div className="statistic-card">
            <span className="stat-title">Total Users</span>
            <span className="stat-value">
              <CountUp start={0} end={188} duration={2.5} />
            </span>
          </div>
          <div className="statistic-card">
            <span className="stat-title">Pending Requests</span>
            <span className="stat-value">
              <CountUp start={0} end={15} duration={2.5} />
            </span>
          </div>
          <div className="statistic-card">
            <span className="stat-title">Wallet Balance</span>
            <span className="stat-value">
              <CountUp start={0} end={129100} duration={2.5} separator="," prefix="₹ " />
            </span>
          </div>
        </div>
      </div>

      {/* Recent Users Section */}
      <div className="recent-users-wrapper">
        <h3>Recent Users:</h3>
        <div className="recent-users-list">
          <div className="user-item">
            <span>(1) Manish</span>
            <span>manishvm@gmail.com</span>
            <span>12:20:23 PM</span>
          </div>
          <div className="user-item">
            <span>(2) Dinesh</span>
            <span>dinesh@gmail.com</span>
            <span>11:00:19 PM</span>
          </div>
          <div className="user-item">
            <span>(3) Sanjay</span>
            <span>sanjay001@gmail.com</span>
            <span>10:10:13 PM</span>
          </div>
          <div className="user-item">
            <span>(4) Lokesh</span>
            <span>lokesh222@gmail.com</span>
            <span>09:20:59 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
