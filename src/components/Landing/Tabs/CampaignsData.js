import React, { useEffect, useState } from "react";
import MaterialDesignSwitch from "../../Switch/Switch";

const CampaignsData = () => {
  const userData = [
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website ", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website ", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website ", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
    { name	: "Jeevan", Results: "Website purchase", Reach: "1,703", Impressions: "3,704", costPerResult: "$1", amountSpent: "$9,644.00", Ends: "Ongoing"},
  ];
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(userData);
  }, []);

  const handleChange = (e) => {
    const { name, checked } = e.target;
    if (name === "allSelect") {
      let tempUser = users.map((user) => {
        return { ...user, isChecked: checked };
      });
      setUsers(tempUser);
    } else {
      let tempUser = users.map((user) =>
        user.name === name ? { ...user, isChecked: checked } : user
      );
      setUsers(tempUser);
    }
  };
  return (
    <>
      <table id="datatable" className="table table-bordered table-striped">
        <thead>
          <tr>
            <th scope="col">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="allSelect"
                  checked={!users.some((user) => user?.isChecked !== true)}
                  onChange={handleChange}
                />
                <label
                  className="form-check-label"
                  htmlFor="exampleCheck1"
                ></label>
              </div>
            </th>
            <th scope="col"></th>
            <th scope="col">Campaign name</th>
            <th scope="col">Results</th>
            <th scope="col">Reach</th>
            <th scope="col">Impressions</th>
            <th scope="col">Cost per result</th>
            <th scope="col">Amount spent</th>
            <th scope="col">Ends</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <>
              <tr>
                <th>
                  <div className="form-check" key={index}>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      name={user.name}
                      checked={user?.isChecked || false}
                      onChange={handleChange}
                    />
                  </div>
                </th>
                <th>
                  <MaterialDesignSwitch />
                </th>
                <th>{user.name}</th>
                <th>{user.Results}</th>
                <th>{user.Reach}</th>
                <th>{user.Impressions}</th>
                <th>{user.costPerResult}</th>
                <th>{user.amountSpent}</th>
                <th>{user.Ends}</th>
              </tr>
            </>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default CampaignsData;
