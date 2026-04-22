let sally = 'Sally Smith'
let mark = 'Mark Martin'
let holly = 'Holly Golightly'
let jane = 'Jane Doe'
let kokoko = 'Kokoro Kringle'
const element = (
    <ul style={{'color':'blue', 'fontSize': '24px'}}>
        <li>{sally}</li>
        <li>{mark}</li>
        <li>{holly}</li>
        <li>{jane}</li>
        <li>{kokoko}</li>
    </ul>
)
ReactDOM.render(element, document.getElementById('content'))