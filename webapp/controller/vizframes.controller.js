sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.mt.fiori.jsondata.controller.vizframes", {

        onInit: function () {

            var oData = {

                selectedCourse: "All",
                selectedResult: "All",

                courses: [
                    { key: "All", text: "All Courses" },
                    { key: "CSE", text: "CSE" },
                    { key: "ECE", text: "ECE" },
                    { key: "IT", text: "IT" }
                ],

                results: [
                    { key: "All", text: "All Results" },
                    { key: "Pass", text: "Pass" },
                    { key: "Fail", text: "Fail" }
                ],

               students: [

{ ID: "S1", Name: "Asha", Course: "CSE", Marks: 85, Fees: 5000, Result: "Pass", Month: "Jan", Attendance: 92, Grade: "A", City: "Hyderabad" },
{ ID: "S2", Name: "Rahul", Course: "ECE", Marks: 70, Fees: 4500, Result: "Fail", Month: "Jan", Attendance: 80, Grade: "B", City: "Vizag" },
{ ID: "S3", Name: "Divya", Course: "CSE", Marks: 92, Fees: 5200, Result: "Pass", Month: "Feb", Attendance: 95, Grade: "A", City: "Chennai" },
{ ID: "S4", Name: "Kiran", Course: "IT", Marks: 60, Fees: 4000, Result: "Fail", Month: "Feb", Attendance: 75, Grade: "C", City: "Bangalore" },
{ ID: "S5", Name: "Ravi", Course: "CSE", Marks: 88, Fees: 6000, Result: "Pass", Month: "Mar", Attendance: 90, Grade: "A", City: "Hyderabad" },
{ ID: "S6", Name: "Sneha", Course: "ECE", Marks: 81, Fees: 4800, Result: "Pass", Month: "Mar", Attendance: 85, Grade: "B", City: "Mumbai" },

{ ID: "S7", Name: "Anil", Course: "CSE", Marks: 78, Fees: 5200, Result: "Pass", Month: "Apr", Attendance: 88, Grade: "B", City: "Delhi" },
{ ID: "S8", Name: "Priya", Course: "IT", Marks: 66, Fees: 4100, Result: "Fail", Month: "Apr", Attendance: 72, Grade: "C", City: "Pune" },
{ ID: "S9", Name: "Kavya", Course: "ECE", Marks: 90, Fees: 4700, Result: "Pass", Month: "May", Attendance: 93, Grade: "A", City: "Chennai" },
{ ID: "S10", Name: "Arjun", Course: "CSE", Marks: 55, Fees: 4500, Result: "Fail", Month: "May", Attendance: 68, Grade: "C", City: "Vizag" },

{ ID: "S11", Name: "Megha", Course: "IT", Marks: 82, Fees: 4300, Result: "Pass", Month: "Jun", Attendance: 87, Grade: "B", City: "Hyderabad" },
{ ID: "S12", Name: "Rohit", Course: "ECE", Marks: 74, Fees: 4600, Result: "Pass", Month: "Jun", Attendance: 85, Grade: "B", City: "Mumbai" },

{ ID: "S13", Name: "Deepa", Course: "CSE", Marks: 95, Fees: 6000, Result: "Pass", Month: "Jan", Attendance: 96, Grade: "A", City: "Delhi" },
{ ID: "S14", Name: "Suresh", Course: "IT", Marks: 48, Fees: 3900, Result: "Fail", Month: "Feb", Attendance: 65, Grade: "D", City: "Pune" },
{ ID: "S15", Name: "Lakshmi", Course: "ECE", Marks: 84, Fees: 4700, Result: "Pass", Month: "Mar", Attendance: 89, Grade: "A", City: "Chennai" },

{ ID: "S16", Name: "Manoj", Course: "CSE", Marks: 67, Fees: 5300, Result: "Pass", Month: "Apr", Attendance: 78, Grade: "C", City: "Hyderabad" },
{ ID: "S17", Name: "Swathi", Course: "ECE", Marks: 91, Fees: 4900, Result: "Pass", Month: "May", Attendance: 94, Grade: "A", City: "Vizag" },
{ ID: "S18", Name: "Ramesh", Course: "IT", Marks: 73, Fees: 4200, Result: "Pass", Month: "Jun", Attendance: 83, Grade: "B", City: "Bangalore" },

{ ID: "S19", Name: "Geeta", Course: "CSE", Marks: 86, Fees: 5500, Result: "Pass", Month: "Jan", Attendance: 90, Grade: "A", City: "Mumbai" },
{ ID: "S20", Name: "Vivek", Course: "ECE", Marks: 52, Fees: 4400, Result: "Fail", Month: "Feb", Attendance: 70, Grade: "C", City: "Delhi" },

{ ID: "S21", Name: "Pooja", Course: "IT", Marks: 79, Fees: 4100, Result: "Pass", Month: "Mar", Attendance: 88, Grade: "B", City: "Hyderabad" },
{ ID: "S22", Name: "Raju", Course: "CSE", Marks: 63, Fees: 4800, Result: "Pass", Month: "Apr", Attendance: 75, Grade: "C", City: "Vizag" },
{ ID: "S23", Name: "Neha", Course: "ECE", Marks: 88, Fees: 4600, Result: "Pass", Month: "May", Attendance: 91, Grade: "A", City: "Chennai" },

{ ID: "S24", Name: "Aravind", Course: "IT", Marks: 58, Fees: 4200, Result: "Fail", Month: "Jun", Attendance: 69, Grade: "C", City: "Bangalore" },
{ ID: "S25", Name: "Sita", Course: "CSE", Marks: 93, Fees: 5700, Result: "Pass", Month: "Jan", Attendance: 96, Grade: "A", City: "Delhi" },

{ ID: "S26", Name: "Karthik", Course: "ECE", Marks: 77, Fees: 4500, Result: "Pass", Month: "Feb", Attendance: 84, Grade: "B", City: "Mumbai" },
{ ID: "S27", Name: "Keerthi", Course: "IT", Marks: 68, Fees: 4000, Result: "Pass", Month: "Mar", Attendance: 78, Grade: "C", City: "Pune" },

{ ID: "S28", Name: "Ajay", Course: "CSE", Marks: 89, Fees: 6000, Result: "Pass", Month: "Apr", Attendance: 92, Grade: "A", City: "Hyderabad" },
{ ID: "S29", Name: "Harsha", Course: "ECE", Marks: 74, Fees: 4800, Result: "Pass", Month: "May", Attendance: 83, Grade: "B", City: "Chennai" },

{ ID: "S30", Name: "Teja", Course: "IT", Marks: 61, Fees: 3900, Result: "Fail", Month: "Jun", Attendance: 72, Grade: "C", City: "Vizag" },

{ ID: "S31", Name: "Madhu", Course: "CSE", Marks: 82, Fees: 5600, Result: "Pass", Month: "Jan", Attendance: 89, Grade: "B", City: "Delhi" },
{ ID: "S32", Name: "Nikhil", Course: "ECE", Marks: 90, Fees: 4700, Result: "Pass", Month: "Feb", Attendance: 93, Grade: "A", City: "Mumbai" },

{ ID: "S33", Name: "Aditi", Course: "IT", Marks: 55, Fees: 4000, Result: "Fail", Month: "Mar", Attendance: 68, Grade: "C", City: "Pune" },
{ ID: "S34", Name: "Varun", Course: "CSE", Marks: 87, Fees: 5800, Result: "Pass", Month: "Apr", Attendance: 91, Grade: "A", City: "Hyderabad" },

{ ID: "S35", Name: "Snehal", Course: "ECE", Marks: 72, Fees: 4600, Result: "Pass", Month: "May", Attendance: 82, Grade: "B", City: "Chennai" },
{ ID: "S36", Name: "Ritika", Course: "IT", Marks: 66, Fees: 4100, Result: "Fail", Month: "Jun", Attendance: 74, Grade: "C", City: "Bangalore" },

{ ID: "S37", Name: "Chaitanya", Course: "CSE", Marks: 91, Fees: 5900, Result: "Pass", Month: "Jan", Attendance: 95, Grade: "A", City: "Hyderabad" },

                ],

                filteredStudents: [],
                courseChart: [],
                resultChart: [],
                feeChart: [],
                avgMarks: [],
                enrollment: [],
                stack: [],
                attendanceChart: [],       
                marksDist: []              // ✅ NEW
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "model");

            this._prepareDashboardData("All", "All");
        },

        onFilterChange: function () {
            var oModel = this.getView().getModel("model");
            this._prepareDashboardData(
                oModel.getProperty("/selectedCourse"),
                oModel.getProperty("/selectedResult")
            );
        },

        onReset: function () {
            var oModel = this.getView().getModel("model");

            oModel.setProperty("/selectedCourse", "All");
            oModel.setProperty("/selectedResult", "All");

            this._prepareDashboardData("All", "All");
        },

        _prepareDashboardData: function (sCourse, sResult) {

            var oModel = this.getView().getModel("model");
            var aStudents = oModel.getProperty("/students");

            var aFiltered = aStudents.filter(function (stu) {
                return (sCourse === "All" || stu.Course === sCourse) &&
                       (sResult === "All" || stu.Result === sResult);
            });

            oModel.setProperty("/filteredStudents", aFiltered);

            oModel.setProperty("/courseChart", this._getCourseCount(aFiltered));
            oModel.setProperty("/resultChart", this._getResultCount(aFiltered));
            oModel.setProperty("/feeChart", this._getMonthlyFees(aFiltered));
            oModel.setProperty("/avgMarks", this._getAverageMarks(aFiltered));
            oModel.setProperty("/enrollment", this._getMonthlyEnrollment(aFiltered));
            oModel.setProperty("/stack", this._getStackData(aFiltered));

            // ✅ NEW CHARTS
            oModel.setProperty("/attendanceChart", this._getAttendance(aFiltered));
            oModel.setProperty("/marksDist", this._getMarksDistribution(aFiltered));
            setTimeout(function () {
    this._setChartProperties();
}.bind(this), 0);

        },
        
        _setChartProperties: function () {

    // ✅ Column Chart (Course Wise Count)
  this.byId("courseChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: {
            visible: true,
            position: "top"
        },

        dataPointStyle: {
            rules: [
                { dataContext: { Category: "CSE" }, properties: { color: "#3498db" } },
                { dataContext: { Category: "ECE" }, properties: { color: "#2ecc71" } },
                { dataContext: { Category: "IT" }, properties: { color: "#e67e22" } }
            ]
        }
    },

    legend: {
        visible: false 
    }
});



// ✅ Line Chart (Fee Collection)
this.byId("feeChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: {
            visible: true   // ✅ shows values on line
        }
    },

    marker: {
        visible: true,     // ✅ shows dots on line
        size: 6
    },

    valueAxis: {
        title: { visible: false }
    },

    categoryAxis: {
        title: { visible: false }
    },

    legend: {
        visible: false     // ✅ usually not needed for single line
    },

    colorPalette: [
        "#9b59b6"   // ✅ Purple line
    ]
});


    // ✅ Pie (Result Count → %)
this.byId("resultChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: {
            visible: true,
            type: "percentage"
        }
    },

    colorPalette: [
        "#2ecc71",   // ✅ Pass → Green
        "#e74c3c"    // ✅ Fail → Red
    ],

    legend: {
        visible: true   // ✅ shows Pass / Fail
    }
});

  // ✅ Donut (Enrollment → %)
this.byId("enrollmentChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: {
            visible: true,
            type: "percentage",   // ✅ shows %
            showTotal: true       // ✅ shows total in center
        }
    },

    legend: {
        visible: true            // ✅ shows Month names instead of Semantic Range
    },

    colorPalette: [
        "#2980b9",   // Jan → Blue
        "#f39c12",   // Feb → Orange
        "#1abc9c",   // Mar → Teal
        "#8e44ad",   // Apr → Purple
        "#2ecc71",   // May → Green
        "#e74c3c"    // Jun → Red
    ]
});

  this.byId("avgMarksChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: { visible: true },

        dataPointStyle: {
            rules: [
                {
                    dataContext: { Category: "CSE" },
                    properties: { color: "#e74c3c" }   // Red
                },
                {
                    dataContext: { Category: "ECE" },
                    properties: { color: "#f1c40f" }   // Yellow
                },
                {
                    dataContext: { Category: "IT" },
                    properties: { color: "#2ecc71" }   // Green
                }
            ]
        }
    },

    legend: {
        visible: false   // 
    }
});

    // ✅ Stack Chart (Marks vs Fees)
    this.byId("stackChart")?.setVizProperties({
        title: { visible: false },
        plotArea: {
            dataLabel: { visible: true }
        },
        colorPalette: [
            "#3498db",   // Marks → Blue
            "#e67e22"    // Fees → Orange
        ]
    });

    // ✅ Attendance Chart (NEW if you have)
  this.byId("attendanceChart")?.setVizProperties({
    title: { visible: false },

    plotArea: {
        dataLabel: { visible: true },

        dataPointStyle: {
            rules: [
                {
                    dataContext: { Course: "CSE" },
                    properties: { color: "#1abc9c" }   // Teal
                },
                {
                    dataContext: { Course: "ECE" },
                    properties: { color: "#9b59b6" }   // Purple
                },
                {
                    dataContext: { Course: "IT" },
                    properties: { color: "#f39c12" }   // Orange
                }
            ]
        }
    },

    legend: {
        visible: false   // ✅ remove Semantic Range issue
    }
});

    // ✅ Marks Distribution (NEW)
    this.byId("marksDistChart")?.setVizProperties({
        title: { visible: false },
        plotArea: {
            dataLabel: { visible: true }
        },
        colorPalette: [
            "#2ecc71",  // High → Green
            "#f1c40f",  // Medium → Yellow
            "#e74c3c"   // Low → Red
        ]
    });

}
,

        // ✅ EXISTING FUNCTIONS

        _getCourseCount: function (data) {
            var res = {};
            data.forEach(d => res[d.Course] = (res[d.Course] || 0) + 1);

            return Object.keys(res).map(k => ({
                Category: k,
                Count: res[k]
            }));
        },

        _getResultCount: function (data) {
            var res = {};
            data.forEach(d => res[d.Result] = (res[d.Result] || 0) + 1);

            return Object.keys(res).map(k => ({
                Result: k,
                Count: res[k]
            }));
        },

        _getMonthlyFees: function (data) {
            var res = {};
            data.forEach(d => res[d.Month] = (res[d.Month] || 0) + d.Fees);

            var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

            return months.map(m => ({
                Month: m,
                Fees: res[m] || 0
            }));
        },

        _getAverageMarks: function (data) {
            var sum = {}, count = {};

            data.forEach(d => {
                sum[d.Course] = (sum[d.Course] || 0) + d.Marks;
                count[d.Course] = (count[d.Course] || 0) + 1;
            });

            return Object.keys(sum).map(k => ({
                Category: k,
                Marks: sum[k] / count[k]
            }));
        },

        _getMonthlyEnrollment: function (data) {
            var res = {};
            data.forEach(d => res[d.Month] = (res[d.Month] || 0) + 1);

            return Object.keys(res).map(k => ({
                Month: k,
                Count: res[k]
            }));
        },

        _getStackData: function (data) {
            return data.map(d => ({
                Category: d.Course,
                Marks: d.Marks,
                Fees: d.Fees
            }));
        },

        //  NEW FUNCTIONS

        _getAttendance: function (data) {
            var sum = {}, count = {};

            data.forEach(d => {
                sum[d.Course] = (sum[d.Course] || 0) + d.Attendance;
                count[d.Course] = (count[d.Course] || 0) + 1;
            });

            return Object.keys(sum).map(k => ({
                Course: k,
                Attendance: sum[k] / count[k]
            }));
        },

        _getMarksDistribution: function (data) {
            var res = {};

            data.forEach(d => {

                var range = d.Marks > 75 ? "High" :
                            d.Marks > 50 ? "Medium" : "Low";

                var key = d.Course + "_" + range;
                res[key] = (res[key] || 0) + 1;
            });

            return Object.keys(res).map(k => {
                var parts = k.split("_");
                return {
                    Course: parts[0],
                    Range: parts[1],
                    Count: res[k]
                };
            });
        }

    });
});