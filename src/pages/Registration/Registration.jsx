import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/userSlice";
import { useNavigate } from "react-router-dom";

import "./Registration.css";

function Registration() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    checked: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    let tempErrors = {};

    if (!formData.name.trim())
      tempErrors.name = "Name is required";

    if (!formData.username.trim())
      tempErrors.username = "Username is required";

    if (!formData.email.trim())
      tempErrors.email = "Email is required";

    if (!formData.mobile.trim())
      tempErrors.mobile = "Mobile number is required";

    if (!formData.checked)
      tempErrors.checked = "Please accept terms";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      dispatch(
        setUser({
          name: formData.name,
          username: formData.username,
          email: formData.email,
          mobile: formData.mobile,
        })
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: formData.name,
          username: formData.username,
          email: formData.email,
          mobile: formData.mobile,
        })
      );

      navigate("/category");
    }
  };

  return (
    <div className="registration-container">

      <div className="left-section">
        <h1>Super App</h1>
      </div>

      <div className="right-section">

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Name"
            name="name"
            onChange={handleChange}
          />
          <p>{errors.name}</p>

          <input
            type="text"
            placeholder="Username"
            name="username"
            onChange={handleChange}
          />
          <p>{errors.username}</p>

          <input
            type="email"
            placeholder="Email"
            name="email"
            onChange={handleChange}
          />
          <p>{errors.email}</p>

          <input
            type="text"
            placeholder="Mobile"
            name="mobile"
            onChange={handleChange}
          />
          <p>{errors.mobile}</p>

          <div className="checkbox">
            <input
              type="checkbox"
              name="checked"
              onChange={handleChange}
            />
            <span>Share my registration data with Super App</span>
          </div>

          <p>{errors.checked}</p>

          <button type="submit">
            SIGN UP
          </button>

        </form>

      </div>

    </div>
  );
}

export default Registration;