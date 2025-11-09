import {Component} from 'react'
import {Div, Select, Button, MemeGenerator1, Heading} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]
// Write your code here
class MemeGenerator extends Component {
  state = {
    inputUrl: '',
    topText: '',
    bottomText: '',
    fontSize: 8,
    isSubmited: '',
  }

  btn = event => {
    this.setState({fontSize: event.target.value})
  }

  submitForm = event => {
    event.preventDefault()
    const {inputUrl, bottomText, topText} = this.state
    const newData = {
      imgUrl: inputUrl,
      topSideText: topText,
      bottomSideText: bottomText,
    }
    this.setState({isSubmited: newData})
  }

  onChangeUrl = event => {
    this.setState({inputUrl: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  render() {
    const {isSubmited, fontSize} = this.state
    return (
      <Div>
        <form onSubmit={this.submitForm}>
          <h1>Meme Generator</h1>
          <label htmlFor="imgUrl">Image URL</label>
          <br />
          <input
            id="imgUrl"
            onChange={this.onChangeUrl}
            type="text"
            placeholder="Enter the Image URL"
          />
          <br />
          <br />
          <label htmlFor="top">Top Text</label>
          <br />
          <input
            id="top"
            onChange={this.onChangeTopText}
            type="text"
            placeholder="Enter the Top Text"
          />
          <br />
          <br />
          <label htmlFor="bottom">Bottom Text</label>
          <br />
          <input
            id="bottom"
            onChange={this.onChangeBottomText}
            type="text"
            placeholder="Enter the Bottom Text"
          />
          <br />
          <br />
          <label htmlFor="fontSize">Font Size</label>
          <br />
          <Select id="fontSize" onChange={this.btn}>
            {fontSizesOptionsList.map(each => (
              <option value={each.displayText} key={each.optionId}>
                {each.displayText}
              </option>
            ))}
          </Select>
          <br />
          <br />
          <Button type="submit">Generate</Button>
        </form>
        <MemeGenerator1 isSubmited={isSubmited} data-testid="meme">
          <Heading fontSize={fontSize}>{isSubmited.topSideText}</Heading>
          <Heading fontSize={fontSize}>{isSubmited.bottomSideText}</Heading>
        </MemeGenerator1>
      </Div>
    )
  }
}

export default MemeGenerator
