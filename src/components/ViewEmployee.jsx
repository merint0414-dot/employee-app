import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewEmployee = () => {
    const [data, changeData] = useState(
        [
            {
                "slNo": 1,
                "name": "Ashwin Kumar",
                "phoneNo": "9876543210",
                "designation": "Manager",
                "empCode": "EMP001"
            },
            {
                "slNo": 2,
                "name": "Rahul Nair",
                "phoneNo": "9876543211",
                "designation": "Developer",
                "empCode": "EMP002"
            },
            {
                "slNo": 3,
                "name": "Neha Sharma",
                "phoneNo": "9876543212",
                "designation": "HR Executive",
                "empCode": "EMP003"
            },
            {
                "slNo": 4,
                "name": "Priya Menon",
                "phoneNo": "9876543213",
                "designation": "Accountant",
                "empCode": "EMP004"
            },
            {
                "slNo": 5,
                "name": "Arjun Das",
                "phoneNo": "9876543214",
                "designation": "Team Lead",
                "empCode": "EMP005"
            },
            {
                "slNo": 6,
                "name": "Sneha Roy",
                "phoneNo": "9876543215",
                "designation": "UI Designer",
                "empCode": "EMP006"
            },

            {
                "slNo": 7,
                "name": "Vishnu Raj",
                "phoneNo": "9876543216",
                "designation": "QA Engineer",
                "empCode": "EMP007"
            },
            {
                "slNo": 8,
                "name": "Anjali Joseph",
                "phoneNo": "9876543217",
                "designation": "Business Analyst",
                "empCode": "EMP008"
            },
            {
                "slNo": 9,
                "name": "Rohit Verma",
                "phoneNo": "9876543218",
                "designation": "Support Engineer",
                "empCode": "EMP009"
            },
            {
                "slNo": 10,
                "name": "Meera Pillai",
                "phoneNo": "9876543219",
                "designation": "Project Manager",
                "empCode": "EMP010"
            },
            {
                "slNo": 1,
                "name": "name",
                "phoneNo": "phoneNo",
                "designation": "designation",
                "empCode": "designation"
            }
        ]
    )
    return (
        <div>
            <NavigationBar />
            <div className="container mt-3">
                <div className="row">
                    <div className="col-12">
                        <h1 className="text-center mb-4">Employee Details Table</h1>

                        <div className="table-responsive">
                            <table className="table table-hover table-bordered">
                                <thead className="table-primary">
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Emp Code</th>
                                        <th>Phone No.</th>
                                        <th>Designation</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {data.map(
                                        (value, index) => {
                                            return (
                                                <tr>
                                                    <th>{value.slNo}</th>
                                                    <td>{value.name}</td>
                                                    <td>{value.empCode}</td>
                                                    <td>{value.phoneNo}</td>
                                                    <td>{value.designation}</td>
                                                </tr>
                                            )
                                        }
                                    )}

                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            </div>
        </div>

    )
}

export default ViewEmployee