import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section
        style={{
          height: "600px",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
        }}
      >

        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.55)",
          }}
        ></div>

        {/* Hero Content */}
        <div
          style={{
            position: "relative",
            color: "white",
            maxWidth: "700px",
            padding: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "52px",
              marginBottom: "15px",
            }}
          >
            Delicious Food, Made for You
          </h1>

          <p
            style={{
              fontSize: "20px",
              marginBottom: "30px",
            }}
          >
            Enjoy fresh, delicious meals prepared with love and served just
            the way you like them.
          </p>

          <Link
            to="/menu"
            style={{
              backgroundColor: "#e67e22",
              color: "white",
              padding: "14px 30px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "17px",
              fontWeight: "bold",
            }}
          >
            Explore Menu
          </Link>
        </div>
      </section>

      {/* Welcome Section */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h2>Welcome to Our Restaurant</h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "15px auto",
            color: "#555",
            fontSize: "17px",
            lineHeight: "1.6",
          }}
        >
          From delicious starters to satisfying main courses, we bring
          quality food and a great dining experience right to you.
        </p>
      </section>

    </div>
  );
}

export default Home;