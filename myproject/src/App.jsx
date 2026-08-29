import React, { Component } from 'react';
import PropTypes from 'prop-types';
import State from './State';

import HOME from './SATEL_LIGTING/Home';








class App extends Component {
  constructor(props) {
    super(props);

  }

 

  render() {

    return (
      <div>

<HOME/>

      </div>
    );
  }
}

App.propTypes = {

};

export default App;