// ** React Imports
import { useEffect, useState } from 'react'

// ** Third Party Imports
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js'

// ** Component Import
const ReactDraftWysiwyg = dynamic(() => import('react-draft-wysiwyg').then(mod => mod.Editor), {
  ssr: false
})
import draftToHtml from 'draftjs-to-html'
import dynamic from 'next/dynamic'
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css'

interface EditorControlledProps {
  placeholder: string
  setValue: (value: string) => void
  data?: string
}

const EditorControlled = ({ placeholder, setValue, data = '' }: EditorControlledProps) => {
  // ** State
  const [value, setValues] = useState(() => {
    if (data) {
      const blocksFromHTML = convertFromHTML(data)
      const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks)
      return EditorState.createWithContent(contentState)
    }
    return EditorState.createEmpty()
  })

  // ** Function to get HTML content
  const getContent = () => {
    const contentState = value.getCurrentContent()
    const rawContentState = convertToRaw(contentState)
    const html = draftToHtml(rawContentState)
    setValue(html)
  }

  useEffect(() => {
    if (data) {
      const blocksFromHTML = convertFromHTML(data)
      const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks)
      const editorState = EditorState.createWithContent(contentState)
      setValues(editorState)
    }
  }, [data])

  return (
    <ReactDraftWysiwyg
      onChange={getContent}
      placeholder={placeholder}
      editorState={value}
      onEditorStateChange={setValues}
    />
  )
}

export default EditorControlled
