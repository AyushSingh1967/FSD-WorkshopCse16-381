import React from 'react'
import{ useState} from "react" ;
import axios from "axios";
const url = "https://example.com/api/signup"; 
const SignUp = () => {
  const [formData, setFormData] = useState({
    Id: " ",
    email: " ",
    Name: " ",
  });
  const handleChange = (e) => 
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,    
    });
const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      const response = await axios.post('${url}', formData);
      console.log(response.data);
    } catch (error) {
      console.error('Error signing up:', error);
    }
  }
}