 // HTML ELEMENTS IDs
 const crapsusernameinput = "craps-username-input"
 const crapsregistrationpane = "craps-registration"
 const crapsmainsection = "craps-main-section"


 function registerCrapsPlayer() {
              let crapsusername = document.getElementById("craps-username-input").value
              alert("Got: " + crapsusername)
              removeRefistrationPane () 
              showMainGameSection ()
            }

 function removeRefistrationPane () {
    document.getElementById("craps-registration").style.display = "none";

 }
 function showMainGameSection () {
        document.getElementById("craps-main-section").style.display = "block";
 }