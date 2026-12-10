
import { useEffect, useState } from "react";
import { getCategories } from "../services/categoryAPI";
import "./Categories.css";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const data = await getCategories();

        console.log(data);
        console.log(data.categories);

        if (active) {
          setCategories(data.categories);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="categories-page">

      {/* Page Header */}
      <div className="categories-header">
        <h1>Explore Our Categories</h1>
        <p>
          Discover a variety of delicious dishes made to satisfy every craving.
        </p>
      </div>

      {/* Category Cards */}
      <div className="categories-container">
        {categories.map((category) => (
          <div className="category-card" key={category._id}>

            <div className="category-image-container">
              <img
                src={`/images/${category.image}`}
                alt={category.name}
                className="category-image"
              />
            </div>

            <div className="category-content">
              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <button className="category-button">
                Explore
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Categories;
