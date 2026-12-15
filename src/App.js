
import { Component } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import About from "./components/About";
import NewsInfiniteScroll from "./components/NewsInfiniteScroll";

class App extends Component {
    constructor() {
        super();

        this.state = {
            searchQuery: "India"
        };
    }

    setSearchQuery = (query) => {
        this.setState({ searchQuery: query });
    };

    render() {
        return (
            <div>
                <Navbar
                    searchQuery={this.state.searchQuery}
                    setSearchQuery={this.setSearchQuery}
                />
                <Routes>
                    <Route
                        path="/"
                        element={
                            <NewsInfiniteScroll searchQuery={this.state.searchQuery} />
                        }
                    />
                    <Route
                    path="/about"
                    element={
                      <About/>
                    }
                    />
                </Routes>
            </div>
        );
    }
}

export default App;
