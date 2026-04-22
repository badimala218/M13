let sally = 'Sally Smith';
let mark = 'Mark Martin';
let holly = 'Holly Golightly';
let jane = 'Jane Doe';
let kokoko = 'Kokoro Kringle';
const element = /*#__PURE__*/React.createElement("ul", {
  style: {
    'color': 'blue',
    'fontSize': '24px'
  }
}, /*#__PURE__*/React.createElement("li", null, sally), /*#__PURE__*/React.createElement("li", null, mark), /*#__PURE__*/React.createElement("li", null, holly), /*#__PURE__*/React.createElement("li", null, jane), /*#__PURE__*/React.createElement("li", null, kokoko));
ReactDOM.render(element, document.getElementById('content'));