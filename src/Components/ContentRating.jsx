import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
    constructor() {
        super();

        this.state = {
            like: 0,
            dislike: 0
        };
    }

    handleLike = () => {
        this.setState((prevState) => ({
            like: prevState.like + 1
        }));
    };

    handleDislike = () => {
        this.setState((prevState) => ({
            dislike: prevState.dislike + 1
        }));
    };

    render() {
        return (
            <div className="content-rating">
                <p>
                    <strong>INTERESTING FACTS</strong>
                    <br />
                    Coding helps develop problem-solving and logical thinking skills.
                    <br />
                    Programmers often spend more time fixing and improving code than writing new code.
                    <br />
                    <strong>Practice and patience are important skills for becoming a better programmer.</strong>
                </p>

                <div className="rating-buttons">
                    <button className="like-button" onClick={this.handleLike}>
                        Like ({this.state.like})
                    </button>

                    <button className="dislike-button" onClick={this.handleDislike}>
                        Dislike ({this.state.dislike})
                    </button>
                </div>
            </div>
        );
    }
}

export default ContentRating;