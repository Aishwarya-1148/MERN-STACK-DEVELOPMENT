import { useRef } from 'react'
import { useState } from 'react';

function UncontrolledForms() {
 
    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const departmentRef = useRef();
    const MobileNoRef = useRef();
    const locationRef = useRef();
    const genderRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            department: departmentRef.current.value,
            mobile: MobileNoRef.current.value,
            location: locationRef.current.value,
            gender: genderRef.current.value
        }
        console.log('User Data:', formData);
        alert("Form is Submitted ..! ");
    }
    
    return (
        <div>
            <form className='container' onSubmit={handleSubmit} >
                <h1 className='text-primary'>Un-Controlled Forms</h1>
                <input type="text" name='name' required placeholder='Enter Your Name'
                    ref={nameRef} /> <br /><br />

                <input type="email" name='email' required placeholder='Enter Your Email'
                    ref={emailRef} /> <br /><br />

                <input type="password" name='password' required placeholder='Enter Your Password'
                    ref={passwordRef} /> <br /><br />

                <input type="number" name='mobileNo' required placeholder='Enter Your Mobile Number'
                    ref={MobileNoRef} /> <br /><br />

                <select name="location" ref={locationRef}>
                    <option value="Pune">Pune</option>
                    <option value="Nashik">Nashik</option>
                    <option value="Solapur">Solapur</option>
                </select> <br /> <br />

                <input type='radio' name='male' value="male" ref={genderRef} />Male

                <input type='radio' name='female' value="female" ref={genderRef} />Female

                <input type='radio' name='other' value="other" ref={genderRef} />Other <br></br><br></br>


                <select name="departmemnt" ref={departmentRef}>
                    <option value="HR">HR</option>
                    <option value="Developer">Developer</option>
                    <option value="Tester">Tester</option>
                </select> <br /> <br />

                <button className='btn btn-primary' type='submit' >Register</button>
            </form>
        </div>
    )
}

export default UncontrolledForms;