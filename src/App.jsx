import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    
    // State with Person object + shows boolean + mount timer
    this.state = {
      Person: {
        fullName: "Sarah Chen",
        bio: "Senior Frontend Engineer passionate about React, design systems, and building accessible user interfaces. Loves hiking and coffee.",
        imgSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
        profession: "Senior Frontend Engineer"
      },
      shows: false,
      mountTime: 0
    };
    
    // Bind the toggle method
    this.toggleShow = this.toggleShow.bind(this);
  }

  // Lifecycle: start interval when component mounts
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        mountTime: prevState.mountTime + 1
      }));
    }, 1000);
  }

  // Lifecycle: cleanup interval before unmounting
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // Toggle shows state
  toggleShow() {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  // Format seconds into HH:MM:SS
  formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  render() {
    const { Person, shows, mountTime } = this.state;

    return (
      <div className="app-container">
        <div className="card">
          {/* Timer display */}
          <div className="timer-badge">
            <span>⏱️ Mounted for: {this.formatTime(mountTime)}</span>
          </div>

          {/* Toggle button */}
          <button className={`toggle-btn ${shows ? 'active' : ''}`} onClick={this.toggleShow}>
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Profile card (conditional render) */}
          {shows && (
            <div className="profile-card">
              <img src={Person.imgSrc} alt={Person.fullName} className="profile-img" />
              <h2>{Person.fullName}</h2>
              <p className="profession">{Person.profession}</p>
              <p className="bio">{Person.bio}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;