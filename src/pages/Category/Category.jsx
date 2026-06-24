import { useState } from "react";
import { categories } from "../../utils/constants";
import { useDispatch } from "react-redux";
import { setCategories } from "../../store/categorySlice";
import { useNavigate } from "react-router-dom";

import "./Category.css";

function Category() {
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCategory = (category) => {

    if (selected.includes(category)) {

      setSelected(selected.filter(item => item !== category));

    } else {

      setSelected([...selected, category]);
    }
  };

  const removeCategory = (category) => {
    setSelected(selected.filter(item => item !== category));
  };

  const handleNext = () => {

    if (selected.length < 3) {
      setError("Minimum 3 categories required");
      return;
    }

    dispatch(setCategories(selected));

    localStorage.setItem(
      "categories",
      JSON.stringify(selected)
    );

    navigate("/dashboard");
  };

  return (
    <div className="category-container">

      <div className="left">

        <h1>Super App</h1>

        <h2>Choose your entertainment category</h2>

        <div className="selected-box">

          {selected.map(category => (
            <div className="chip" key={category}>
              {category}

              <span
                onClick={() => removeCategory(category)}
              >
                X
              </span>

            </div>
          ))}

        </div>

        <p>{error}</p>

      </div>

      <div className="right">

        {categories.map(item => (

          <div
            key={item.id}
            className={`card ${
              selected.includes(item.name)
                ? "active"
                : ""
            }`}
            style={{ background: item.color }}
            onClick={() => handleCategory(item.name)}
          >

            <h3>{item.name}</h3>

          </div>

        ))}

        <button
          className="next-btn"
          onClick={handleNext}
        >
          Next Page
        </button>

      </div>

    </div>
  );
}

export default Category;