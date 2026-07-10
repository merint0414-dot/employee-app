import React from 'react'
import NavigationBar from './NavigationBar'

const DeleteEmployee = () => {
  return (
    <div>
        <NavigationBar />
        <div className="container">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="card shadow">
                        <div class="card-header bg-primary text-white text-center">
                                <h3>Delete Employee </h3>
                            </div>
                        <div className="card-body">
                            <div className="row g-3">
                                <div className="col col-12 col-col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                                    <label htmlFor="" className="form-label">Employee Name</label>
                                    <input type="text" className="form-control" />
                                </div>
                                <div className="col col-12 col-col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                                    <button className="btn btn-danger">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DeleteEmployee