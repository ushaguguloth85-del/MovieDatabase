import {BrowserRouter, Switch, Route} from 'react-router-dom'

import Navbar from './components/Navbar'
import MoviesList from './components/MoviesList'
import MovieDetails from './components/MovieDetails'

import './App.css'

const App = () => (
  <BrowserRouter>
    <div className="app-container">
      <Navbar />
      <Switch>
        <Route exact path="/" component={() => <MoviesList type="popular" />} />
        <Route
          exact
          path="/top-rated"
          component={() => <MoviesList type="top_rated" />}
        />
        <Route
          exact
          path="/upcoming"
          component={() => <MoviesList type="upcoming" />}
        />
        <Route exact path="/movies/:id" component={MovieDetails} />
        <Route
          exact
          path="/search"
          component={() => <MoviesList type="search" />}
        />
      </Switch>
    </div>
  </BrowserRouter>
)

export default App
