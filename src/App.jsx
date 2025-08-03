import './App.css'
import '@material/web/button/filled-button.js';
import '@material/web/fab/fab.js';
import '@material/web/icon/icon.js';
import '@material/web/progress/circular-progress.js';
import '@material/web/progress/linear-progress.js';
import '@material/web/textfield/outlined-text-field.js';
function App() {
  

  return (
    <>
      <div>
        <md-filled-button onClick={() => alert('Button clicked!')}>
          click me
        </md-filled-button>

       <md-circular-progress value="0.95"></md-circular-progress>
       <md-circular-progress indeterminate></md-circular-progress>

      <md-linear-progress indeterminate></md-linear-progress><br/>
      <md-linear-progress value="0.5"></md-linear-progress><br/>

      <md-outlined-text-field label="Outlined" value="Value"></md-outlined-text-field>
      </div>
    </>
  )
}

export default App
