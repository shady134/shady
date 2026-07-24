document.addEventListener("DOMContentLoaded", function(){


    // Register Form

    const registerForm = document.getElementById("registerForm");


    if(registerForm){

        registerForm.addEventListener("submit", function(event){

            event.preventDefault();


            const fullName = document.getElementById("fullname").value;

            const email = document.getElementById("email").value;

            const username = document.getElementById("username").value;

            const password = document.getElementById("password").value;

            const confirmPassword = document.getElementById("confirmPassword").value;



            if(password !== confirmPassword){

                alert("Passwords do not match!");

                return;

            }


            localStorage.setItem("userEmail", email);

            localStorage.setItem("username", username);

            localStorage.setItem("password", password);

            localStorage.setItem("fullName", fullName);



            alert("Registration Successful!");

            window.location.href = "login.html";


        });

    }





    // Login Form


    const loginForm = document.getElementById("loginForm");


    if(loginForm){


        loginForm.addEventListener("submit", function(event){


            event.preventDefault();


            const email = document.getElementById("email").value;

            const username = document.getElementById("username").value;

            const password = document.getElementById("password").value;



            const savedEmail = localStorage.getItem("userEmail");

            const savedUsername = localStorage.getItem("username");

            const savedPassword = localStorage.getItem("password");



            if(

                email === savedEmail &&

                username === savedUsername &&

                password === savedPassword

            ){


                alert("Login Successful!");


                localStorage.setItem("isLoggedIn", "true");


                window.location.href = "index.html";


            }

            else{


                alert("Invalid Email, Username, or Password");


            }



        });


    }





    // Booking Form


    const bookingForm = document.getElementById("bookingForm");


    if(bookingForm){


        bookingForm.addEventListener("submit", function(event){


            event.preventDefault();



            const name = document.getElementById("name").value;

            const course = document.getElementById("course").value;



            alert(

                "Thank you " + name +

                "! Your booking for " +

                course +

                " has been confirmed."

            );



            bookingForm.reset();



        });


    }



});