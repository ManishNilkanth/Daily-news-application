
import { Component } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import About from "./components/About";
import NewsInfiniteScroll from "./components/NewsInfiniteScroll";
import LoadingBar from "react-top-loading-bar";

class App extends Component {
    constructor() {
        super();

        this.state = {
            searchQuery: "India",
            progress: 10
        };
    }

    setSearchQuery = (query) => {
        this.setState({ searchQuery: query });
    };
    
    setLoadingBarProgress = (progress)=>{
        this.setState({progress:progress})
    }

    render() {
        return (
            <div>
                <Navbar
                    searchQuery={this.state.searchQuery}
                    setSearchQuery={this.setSearchQuery}
                    loadingProgress = {this.state.loadingProgress}
                />
                <LoadingBar
                    color="#f11946"
                    height= {3}
                    progress={this.state.progress}
                />
                <Routes>
                    <Route
                        path="/"
                        element={
                            <NewsInfiniteScroll searchQuery={this.state.searchQuery} setLoadingBarProgress = {this.setLoadingBarProgress} />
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
