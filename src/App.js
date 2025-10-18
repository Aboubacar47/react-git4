import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showProfile: false,
      person: {
        fullName: "Aboubacar Bah",
        bio: "Étudiant en informatique passionné par le développement web.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Développeur Full-Stack",
      },
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ timeSinceMount: this.state.timeSinceMount + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleProfile = () => {
    this.setState({ showProfile: !this.state.showProfile });
  };

  render() {
    const { showProfile, person, timeSinceMount } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Mon Profil</h1>
        <button onClick={this.toggleProfile}>
          {showProfile ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {showProfile && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ borderRadius: "50%", width: "150px", height: "150px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}

        <p style={{ marginTop: "30px" }}>
          Temps depuis le montage : {timeSinceMount} seconde
          {timeSinceMount > 1 ? "s" : ""}
        </p>
      </div>
    );
  }
}

export default App;