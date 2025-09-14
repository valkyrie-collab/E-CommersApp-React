import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import signImage from "./assets/img/SignUp-Image.jpg"

function Test() {
    const [role, setRole] = useState("");
    // const [studentClass, setStudentClass] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const overlayRef = useRef(null);
    const formRef = useRef(null);
    const imageRef = useRef(null);

    const handleLogin = async () => { //event
        // event.preventDefault();

        // const userId = event.target.userId.value;
        // const password = event.target.password.value;
        // const storedUser = JSON.parse(localStorage.getItem("classname"));
        // const studentClassName = storedUser?.className || "";

        // try {
        //     const response = await fetch("http://localhost:8080/student/logincredentials", {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify({ userId, password, className:studentClassName }),
        //     });

        //     const data = await response.json();
        //     console.log(data);

        //     if (data.userId !== 0) {
        //         console.log(data.userId);
        //         localStorage.setItem("user", JSON.stringify(data));
        //         //console.log(JSON.parse(localStorage.getItem("user")));
        //         window.location.href = "/page/FrontPage";
        //     } else {
        //         alert("Invalid credentials");
        //     }
        // } catch (error) {
        //     console.error("Login error:", error);
        // }
    };

    const handleSignUp = async () => { //event
        //  event.preventDefault();

        // const formData = new FormData();
        // formData.append("userId", event.target.userId.value);
        // formData.append("studentName", event.target.studentName.value);
        // formData.append("username", event.target.username.value);
        // formData.append("email", event.target.email.value);
        // formData.append("password", event.target.password.value);
        // formData.append("role", event.target.role.value);

        // if (event.target.password.value !== event.target.repassword.value) {
        //     alert("Passwords do not match!");
        //     return;
        // }

        // if (selectedImage) {
        //     const imageFile = event.target.profileImage.files[0];
        //     formData.append("imageType", imageFile.type);
        //     formData.append("imageName", imageFile.name);
        //     formData.append("imageData", imageFile);
        // }

        // try {
        //     const response = await fetch("http://localhost:8080/student/signincredentials", {
        //         method: "POST",
        //         body: formData,
        //     });

        //     const data = await response.json();

        //     if (data.userId !== 0) {
        //         localStorage.setItem("classname", JSON.stringify({"className" : studentClass}));
        //         alert("Registration successful! Please login.");
        //         setIsSignUp(false);
        //     } else {
        //         alert("Registration failed!");
        //     }
        // } catch (error) {
        //     console.error("Signup error:", error);
        // }
    };

    useEffect(() => {
        if (isSignUp) {
            gsap.to(overlayRef.current, { x: "0.1%", duration: 0.5, ease: "power2.out" });
            gsap.to(formRef.current, { x: "-148%", duration: 0.5, ease: "power2.out" });
            gsap.to(imageRef.current, { x: "67%", duration: 0.5, ease: "power2.out" });
        } else {
            gsap.to(overlayRef.current, { x: "0%", duration: 0.5, ease: "power2.out" });
            gsap.to(formRef.current, { x: "0%", duration: 0.5, ease: "power2.out" });
            gsap.to(imageRef.current, { x: "0%", duration: 0.5, ease: "power2.out" });
        }
    }, [isSignUp]);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(URL.createObjectURL(file));
        }
    };

    return (
        <section className="flex justify-center items-center h-screen w-screen bg-[url('./Model/assets/img/background.jpg')]">
            <div className="relative flex flex-row w-3/5 h-[800px] rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl overflow-hidden">
                {/* Left Side - Image with Text Overlay */}
                <div ref={imageRef} className="relative w-3/5 h-[800px] p-4 overflow-hidden transition-all duration-500">
                    <img className="w-full h-full object-cover rounded-3xl"
                         src={signImage}
                         alt="Background" />
                    <div ref={overlayRef} className="absolute top-4 left-4 p-5 m-4  bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl text-white rounded-3xl text-xl font-bold transition-all duration-500">
                        <h2 className="text-4xl font-roboto">Welcome</h2>
                    </div>
                </div>

                {/* Right Side - Login/Signup Form */}
                <div ref={formRef} className="flex justify-center items-center w-2/5 transition-all duration-500">
                    <div className="p-4 w-full">
                        <h2 className="text-lg font-bold text-gray-800">{isSignUp ? <span className="p-2 text-amber-400">SignIn</span> : <span className="p-2 text-amber-400">LogIn</span>}</h2>

                        {/* Login Form */}
                        {!isSignUp ? (
                            <form onSubmit={handleLogin}>
                                <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl p-2">
                                    <input type="number" name="userId" placeholder="UserId" required
                                       className="w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="password" name="password" placeholder="Password" required
                                       className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                </div>
                                <a type="submit"
                                        className="block mx-auto mt-2 w-full px-4 py-2  bg-blue-600/25 backdrop-blur-lg border border-white/30 shadow-xl rounded-lg hover:bg-blue-600/80 transition-colors duration-300 ease-in-out cursor-pointer select-none">
                                    <span className="flex items-center justify-center text-black">LogIn</span>
                                </a>
                            </form>
                        ) : (
                            <form onSubmit={handleSignUp}>
                                <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl p-2">
                                    <input type="number" name="userId" placeholder="User ID" required
                                        className="w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="text" name="username" placeholder="Username" required
                                        className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="text" name="studentName" placeholder="Your Full Name" required
                                        className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="password" name="password" placeholder="Password" required
                                        className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="password" name="repassword" placeholder="Re-enter Password" required
                                        className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    <input type="email" name="email" placeholder="Email" required
                                        className="mt-2 w-full p-2 border border-gray-300 rounded-lg placeholder:text-black focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                
                                {/* Role Selection */}
                                <select name="role" required
                                        className="mt-2 w-full p-2 border
                                        border-gray-300 rounded-lg
                                        text-black
                                        focus:outline-none focus:ring-2
                                        focus:ring-blue-400"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="" className="text-black">Select Role</option>
                                    <option value="USER" className="text-black">User</option>
                                    <option value="SELLER" className="text-black">Seller</option>
                                </select>

                                {/* {role === "Student" && (
                                    <div className="mt-4">
                                        <label className="block text-amber-400 font-medium">Select Class</label>
                                        <select
                                            name="className"
                                            value={studentClass}
                                            onChange={(e) => setStudentClass(e.target.value)}
                                            className="mt-2 w-full p-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        >
                                            <option value="" className="text-black">Choose Class</option>
                                            <option value="classOne" className="text-black">I</option>
                                            <option value="classTwo" className="text-black">II</option>
                                            <option value="classThree" className="text-black">III</option>
                                            <option value="classFour" className="text-black">IV</option>
                                            <option value="classFive" className="text-black">V</option>
                                        </select>
                                    </div>
                                )} */}
                                </div>
                                {/* Image Upload */}
                                <div className="mt-3">
                                    <label className="block text-amber-400 text-sm font-medium mb-1">Upload Profile Picture</label>
                                    <input type="file" name="profileImage" accept="image/*" onChange={handleImageChange}
                                           className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg
                                                    file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white
                                                    hover:file:bg-blue-600 transition-all cursor-pointer" />
                                </div>

                                {/* Preview Image */}
                                {selectedImage && (
                                    <div className="mt-3 flex justify-center">
                                        <img src={selectedImage} alt="Profile Preview" className="w-20 h-20 rounded-full shadow-md" />
                                    </div>
                                )}

                                <a type="submit"
                                        className="block mx-auto mt-2 w-full px-4 py-2  bg-blue-600/25 backdrop-blur-lg border border-white/30 shadow-xl rounded-lg hover:bg-blue-600/80 transition-colors duration-300 ease-in-out cursor-pointer select-none">
                                    <span className="flex items-center justify-center text-black">SignIn</span>
                                </a>
                            </form>
                        )}

                        {/* Toggle */}
                        <p className="mt-4 text-black text-sm text-center">
                            {isSignUp ? "Already have an account?" : "Don't have an account?"}
                            <a className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl hover:bg-amber-300/20 transition-colors ease-in-out duration-300 ml-1 cursor-pointer select-none" onClick={() => setIsSignUp(!isSignUp)}>
                                {isSignUp ? <span className="p-2 text-amber-400">LogIn</span> : <span className="p-2 text-amber-400">SignIn</span>}
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Test;