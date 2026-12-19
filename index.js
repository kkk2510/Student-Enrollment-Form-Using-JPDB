
var jpdbBaseURL = "https://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";
var schoolDBName = "SCHOOL";
var studentRelationName = "Student-Table";
var connToken = "90933328|-31949154640634384|90902623";


$("#rollno").focus();

function saveRecord(jsonObj) {
    var lvData = JSON.parse(jsonObj.data);
    localStorage.setItem("recno", lvData.rec_no);
}

function getRollnumber() {
    var rollno = $("#rollno").val();
    return JSON.stringify({ id: rollno });
}

function fillData(jsonObj) {
    saveRecord(jsonObj);
    var data = JSON.parse(jsonObj.data).record;
    $("#fullname").val(data.name);
    $("#studentclass").val(data.studentClass);
    $("#birthdate").val(data.birthDate);
    $("#address").val(data.address);
    $("#enrolldate").val(data.enrollDate);
}

function resetForm() {
    $("#rollno").val("");
    $("#fullname").val("");
    $("#studentclass").val("");
    $("#birthdate").val("");
    $("#address").val("");
    $("#enrolldate").val("");
    $("#rollno").prop("disabled", false);
    $("#fullname").prop("disabled", true);
    $("#studentclass").prop("disabled", true);
    $("#birthdate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrolldate").prop("disabled", true);
    $("#save").prop("disabled", true);
    $("#change").prop("disabled", true);
    $("#reset").prop("disabled", true);
    $("#rollno").focus();
}

function enableOtherFields() {
    $("#fullname").prop("disabled", false);
    $("#studentclass").prop("disabled", false);
    $("#birthdate").prop("disabled", false);
    $("#address").prop("disabled", false);
    $("#enrolldate").prop("disabled", false);
}

function validateData() {
    var rollno = $("#rollno").val();
    var fullname = $("#fullname").val().trim();
    var studentClass = $("#studentclass").val().trim();
    var birthDate = $("#birthdate").val();
    var address = $("#address").val().trim();
    var enrollDate = $("#enrolldate").val();

    if (rollno === "") { alert("Roll-No missing"); $("#rollno").focus(); return ""; }
    if (fullname === "") { alert("Full-Name missing"); $("#fullname").focus(); return ""; }
    if (studentClass === "") { alert("Class missing"); $("#studentclass").focus(); return ""; }
    if (birthDate === "") { alert("Birth-Date missing"); $("#birthdate").focus(); return ""; }
    if (address === "") { alert("Address missing"); $("#address").focus(); return ""; }
    if (enrollDate === "") { alert("Enrollment-Date missing"); $("#enrolldate").focus(); return ""; }

    var jsonStrObj = {
        id: rollno,
        name: fullname,
        studentClass: studentClass,
        birthDate: birthDate,
        address: address,
        enrollDate: enrollDate
    };
    return JSON.stringify(jsonStrObj);
}


function getStudent() {
    var rollnoJsonObj = getRollnumber();
    var getRequest = createGET_BY_KEYRequest(connToken, schoolDBName, studentRelationName, rollnoJsonObj);
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(getRequest, jpdbBaseURL, jpdbIRL);
    jQuery.ajaxSetup({ async: true });

    if (resJsonObj.status === 400) {
      
        $("#save").prop("disabled", false);
        $("#reset").prop("disabled", false);
        enableOtherFields();
        $("#fullname").focus();
    } else if (resJsonObj.status === 200) {
      
        $("#rollno").prop("disabled", true);
        fillData(resJsonObj);
        $("#change").prop("disabled", false);
        $("#reset").prop("disabled", false);
        enableOtherFields();
        $("#fullname").focus();
    }
}

function saveData() {
    var jsonStrObj = validateData();
    if (jsonStrObj === "") { return; }
    var putRequest = createPUTRequest(connToken, jsonStrObj, schoolDBName, studentRelationName);
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });
    resetForm();
}

function changeData() {
    $("#change").prop("disabled", true);
    var jsonChg = validateData();
    if (jsonChg === "") { $("#change").prop("disabled", false); return; }
    var updateRequest = createUPDATERecordRequest(connToken, jsonChg, schoolDBName, studentRelationName, localStorage.getItem("recno"));
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });
    console.log(resJsonObj);
    resetForm();
}


resetForm();
