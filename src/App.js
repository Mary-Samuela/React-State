import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Cristiano Ronaldo",
        bio: "Cristiano Ronaldo is a Portuguese professional footballer widely regarded as one of the greatest players of all time.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg",
        profession: "Professional Footballer",
      },

      shows: false,
      timeSinceMount: 0,
    };
  }

  // Lifecycle method: runs when component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeSinceMount: this.state.timeSinceMount + 1,
      });
    }, 1000);
  }

  // Lifecycle method: runs when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Toggle function
  toggleShow = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>React Class Component Profile</h1>

        {/* Button */}
        <button onClick={this.toggleShow} style={{ padding: "10px 20px" }}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Show profile conditionally */}
        {this.state.shows && (
          <div
            style={{
              border: "1px solid gray",
              borderRadius: "10px",
              padding: "20px",
              width: "300px",
              margin: "20px auto",
            }}
          >
            <img
              src={this.state.Person.imgSrc}
              alt="profile"
              style={{ width: "100%", borderRadius: "10px" }}
            />

            <h2>{this.state.Person.fullName}</h2>

            <p>
              <strong>Profession:</strong> {this.state.Person.profession}
            </p>

            <p>{this.state.Person.bio}</p>
          </div>
        )}

        {/* Timer */}
        <p>
          Component mounted since: <strong>{this.state.timeSinceMount}</strong>{" "}
          seconds
        </p>
      </div>
    );
  }
}

export default App;
