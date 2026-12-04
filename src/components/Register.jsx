import {useState} from 'react'
function Register({onClose,onRegister,onShowLogin}){
 const [formData,setFormData]=useState({name:'',email:'',phone:'',password:'',confirmPassword:'',course:''});const [error,setError]=useState('');const [loading,setLoading]=useState(false)
 function handleChange(e){setFormData(p=>({...p,[e.target.name]:e.target.value}))}
 async function handleSubmit(e){e.preventDefault();setError('');if(formData.password!==formData.confirmPassword){setError('Passwords do not match.');return}if(formData.password.length<8){setError('Password must contain at least 8 characters.');return}setLoading(true);try{await onRegister({name:formData.name,email:formData.email,phone:formData.phone,password:formData.password,course:formData.course})}catch(err){setError(err.message||'Registration could not be completed.')}finally{setLoading(false)}}
 return <div className="register-overlay"><div className="register-container"><button type="button" className="details-close" onClick={onClose}>×</button><span className="eyebrow">JOIN LEARNHUB</span><h2>Create Your Account</h2><p className="register-description">Register to begin your learning journey.</p><form onSubmit={handleSubmit}>
 <label>Full Name</label><input name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" minLength="2" maxLength="100" required/>
 <label>Email Address</label><input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required/>
 <label>Phone Number</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit phone number" pattern="[0-9]{10}" required/>
 <label>Select Course</label><select name="course" value={formData.course} onChange={handleChange} required><option value="">Choose a course</option>{['Web Development','React Development','Java Programming','Python Programming','Data Analytics','Database Management'].map(c=><option key={c}>{c}</option>)}</select>
 <label>Password</label><input type="password" name="password" value={formData.password} onChange={handleChange} minLength="8" maxLength="72" autoComplete="new-password" required/>
 <label>Confirm Password</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password" required/>
 {error&&<p className="register-error" role="alert">{error}</p>}<button disabled={loading} type="submit" className="btn btn-primary register-submit">{loading?'Creating account…':'Create Account →'}</button></form><p className="auth-switch">Already have an account? <button type="button" onClick={onShowLogin}>Log in</button></p></div></div>
}
export default Register
