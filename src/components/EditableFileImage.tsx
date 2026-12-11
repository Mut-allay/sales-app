import { FC, useRef, useState, KeyboardEvent } from 'react'
import Slider from 'rc-slider'
import { Image } from '@react-pdf/renderer'
import useOnClickOutside from '../hooks/useOnClickOutside'
import compose from '../styles/compose'
import 'rc-slider/assets/index.css'

interface Props {
  className?: string
  placeholder?: string
  value?: string
  width?: number
  onChangeImage?: (value: string) => void
  onChangeWidth?: (value: number) => void
  pdfMode?: boolean
}

const EditableFileImage: FC<Props> = ({
  className,
  placeholder,
  value,
  width,
  onChangeImage,
  onChangeWidth,
  pdfMode,
}) => {
  const fileInput = useRef<HTMLInputElement>(null)
  const widthWrapper = useRef<HTMLDivElement>(null)
  const [isEditing, setIsEditing] = useState<boolean>(false)
  const [showUrlInput, setShowUrlInput] = useState<boolean>(false)
  const [urlValue, setUrlValue] = useState<string>('')
  const marks = {
    100: '100px',
    150: '150px',
    200: '200px',
    250: '250px',
  }

  const handleClickOutside = () => {
    if (isEditing) {
      setIsEditing(false)
    }
  }

  useOnClickOutside(widthWrapper, handleClickOutside)

  const handleUpload = () => {
    fileInput?.current?.click()
  }

  const handleChangeImage = () => {
    if (fileInput?.current?.files) {
      const files = fileInput.current.files

      if (files.length > 0 && typeof onChangeImage === 'function') {
        const reader = new FileReader()

        reader.addEventListener('load', () => {
          if (typeof reader.result === 'string') {
            onChangeImage(reader.result)
          }
        })

        reader.readAsDataURL(files[0])
      }
    }
  }

  const handleChangeWidth = (value: number) => {
    if (typeof onChangeWidth === 'function') {
      onChangeWidth(value)
    }
  }

  const handleEdit = () => {
    setIsEditing(!isEditing)
  }

  const clearImage = () => {
    if (typeof onChangeImage === 'function') {
      onChangeImage('')
    }
  }

  const handleUrlSubmit = () => {
    if (urlValue.trim() && typeof onChangeImage === 'function') {
      onChangeImage(urlValue.trim())
      setShowUrlInput(false)
      setUrlValue('')
    }
  }

  const handleUrlKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleUrlSubmit()
    if (e.key === 'Escape') setShowUrlInput(false)
  }

  if (pdfMode) {
    if (value) {
      return (
        <Image
          style={{
            ...compose(`image ${className ? className : ''}`),
            width: width || 100,
          }}
          src={value}
        />
      )
    } else {
      return <></>
    }
  }

  return (
    <div className={`image ${value ? 'mb-5' : ''} ${className ? className : ''}`}>
      {!value ? (
        <>
          <button type="button" className="image__upload" onClick={handleUpload}>
            {placeholder}
          </button>
          <button
            type="button"
            className="image__upload"
            onClick={() => setShowUrlInput((v) => !v)}
          >
            URL
          </button>
          {showUrlInput && (
            <div className="image__url-wrapper">
              <input
                type="url"
                className="image__url-input"
                placeholder="Paste image URL…"
                value={urlValue}
                onChange={(e) => setUrlValue(e.target.value)}
                onKeyDown={handleUrlKeyDown}
                autoFocus
              />
              <button type="button" onClick={handleUrlSubmit}>
                OK
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <img
            src={value}
            className="image__img"
            alt={placeholder}
            style={{ width: width || 100 }}
          />

          <button
            type="button"
            className="image__change image__change--file"
            onClick={handleUpload}
          >
            Change Image
          </button>
          <button
            type="button"
            className="image__change image__change--url"
            onClick={() => setShowUrlInput((v) => !v)}
          >
            Change URL
          </button>
          {showUrlInput && (
            <div className="image__url-wrapper">
              <input
                type="url"
                className="image__url-input"
                placeholder="Paste image URL…"
                value={urlValue}
                onChange={(e) => setUrlValue(e.target.value)}
                onKeyDown={handleUrlKeyDown}
                autoFocus
              />
              <button type="button" onClick={handleUrlSubmit}>
                OK
              </button>
            </div>
          )}

          <button type="button" className="image__edit" onClick={handleEdit}>
            Resize Image
          </button>

          <button type="button" className="image__remove" onClick={clearImage}>
            Remove
          </button>

          {isEditing && (
            <div ref={widthWrapper} className="image__width-wrapper">
              <Slider
                min={100}
                max={250}
                marks={marks}
                included={false}
                step={1}
                onChange={handleChangeWidth as any}
                defaultValue={width || 100}
              />
            </div>
          )}
        </>
      )}

      <input
        ref={fileInput}
        tabIndex={-1}
        type="file"
        accept="image/*"
        className="image__file"
        onChange={handleChangeImage}
      />
    </div>
  )
}

export default EditableFileImage
