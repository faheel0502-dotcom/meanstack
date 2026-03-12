const API = "http://localhost:3000/jobs";

// post job
function postJob(){

const job = {
title: document.getElementById("title").value,
description: document.getElementById("description").value,
location: document.getElementById("location").value,
type: document.getElementById("type").value
};

fetch(API + "/add",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(job)
})
.then(res=>res.json())
.then(data=>{
alert("Job Posted Successfully");
});

}


// load jobs
function loadJobs(){

fetch(API + "/all")
.then(res=>res.json())
.then(data=>{

let container = document.getElementById("jobs");

container.innerHTML="";

data.forEach(job=>{

container.innerHTML += `
<div class="job">
<h3>${job.title}</h3>
<p>${job.description}</p>
<p><b>Location:</b> ${job.location}</p>
<p><b>Type:</b> ${job.type}</p>
</div>
`;

});

});

}