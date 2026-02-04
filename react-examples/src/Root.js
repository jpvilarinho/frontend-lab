import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom'

import About from './pages/About'
import Home from './pages/Home'

const Root = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/about" component={About} />
        <Redirect to="/" />
      </Switch>
    </BrowserRouter>
  )
}

export default Root
