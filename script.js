let user = localStorage.getItem("user")

if(user){

let email=document.getElementById("userEmail")
let logoutBtn=document.getElementById("logoutBtn")
let loginBtn=document.getElementById("loginBtn")

if(email) email.innerText=user
if(logoutBtn) logoutBtn.classList.remove("hidden")
if(loginBtn) loginBtn.style.display="none"

}
let internships=[

{company:"Google",role:"Web Development Intern",location:"Remote",logo:"https://logo.clearbit.com/google.com",link:"#"},
{company:"Amazon",role:"App Development Intern",location:"Bangalore",logo:"https://logo.clearbit.com/amazon.com",link:"#"},
{company:"Microsoft",role:"AI ML Intern",location:"Hyderabad",logo:"https://logo.clearbit.com/microsoft.com",link:"#"},
{company:"Meta",role:"Data Science Intern",location:"Remote",logo:"https://logo.clearbit.com/meta.com",link:"#"},
{company:"Netflix",role:"Frontend Intern",location:"Remote",logo:"https://logo.clearbit.com/netflix.com",link:"#"},
{company:"Tesla",role:"AI Engineer Intern",location:"USA",logo:"https://logo.clearbit.com/tesla.com",link:"#"},
{company:"Spotify",role:"Backend Intern",location:"Remote",logo:"https://logo.clearbit.com/spotify.com",link:"#"},
{company:"Adobe",role:"UI UX Intern",location:"Bangalore",logo:"https://logo.clearbit.com/adobe.com",link:"#"},
{company:"IBM",role:"Cloud Intern",location:"Hyderabad",logo:"https://logo.clearbit.com/ibm.com",link:"#"},
{company:"Intel",role:"Data Analyst Intern",location:"Remote",logo:"https://logo.clearbit.com/intel.com",link:"#"},
{company:"Uber",role:"Mobile App Intern",location:"Remote",logo:"https://logo.clearbit.com/uber.com",link:"#"},
{company:"Airbnb",role:"Web Developer Intern",location:"Remote",logo:"https://logo.clearbit.com/airbnb.com",link:"#"},
{company:"LinkedIn",role:"AI Research Intern",location:"USA",logo:"https://logo.clearbit.com/linkedin.com",link:"#"},
{company:"PayPal",role:"Software Intern",location:"Bangalore",logo:"https://logo.clearbit.com/paypal.com",link:"#"},
{company:"Salesforce",role:"Backend Developer Intern",location:"Remote",logo:"https://logo.clearbit.com/salesforce.com",link:"#"},
{company:"Oracle",role:"Java Developer Intern",location:"Hyderabad",logo:"https://logo.clearbit.com/oracle.com",link:"#"},
{company:"Samsung",role:"Android Intern",location:"Remote",logo:"https://logo.clearbit.com/samsung.com",link:"#"},
{company:"Nvidia",role:"AI Intern",location:"USA",logo:"https://logo.clearbit.com/nvidia.com",link:"#"},
{company:"Dropbox",role:"Cloud Intern",location:"Remote",logo:"https://logo.clearbit.com/dropbox.com",link:"#"},
{company:"Twitter",role:"Full Stack Intern",location:"Remote",logo:"https://logo.clearbit.com/twitter.com",link:"#"}
]

const list=document.getElementById("list")

function display(data){

list.innerHTML=""

data.forEach(i=>{

list.innerHTML+=`

<div class="card">

<img src="${i.logo}" width="50">

<h2>${i.role}</h2>

<p>${i.company}</p>

<p>${i.location}</p>

<div class="buttons">

<a href="${i.link}" target="_blank">Apply</a>

<button onclick="save('${i.role}')">
Save
</button>

</div>

</div>

`

})

}

display(internships)



document.getElementById("search").addEventListener("keyup",function(){

let value=this.value.toLowerCase()

let filtered=internships.filter(i=>
i.role.toLowerCase().includes(value) ||
i.company.toLowerCase().includes(value)
)

display(filtered)

})


function filterCategory(category){

let filtered=internships.filter(i=>
i.role.toLowerCase().includes(category)
)

display(filtered)

}


function save(role){

let saved = JSON.parse(localStorage.getItem("saved")) || []

saved.push(role)

localStorage.setItem("saved",JSON.stringify(saved))

alert("Internship saved")

}
function logout(){

localStorage.removeItem("user")

location.reload()

}