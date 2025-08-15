import styles from './DropCardMedia.module.scss'
import { useEffect, useRef, useState } from 'react'
import { Lightbox } from 'react-modal-image'
import classnames from 'classnames'

export const DropCardMedia = ({
    drop,
    playVideo,
    fullscreenOnClick,
    className,
    onlyContent,
}) => {
    const videoRef = useRef()
    const { previewImg, previewVideo, name } = drop || {}
    const [lightBoxOpen, setLightBoxOpen] = useState(false)

    useEffect(() => {
        if (videoRef.current && playVideo !== undefined) {
            if (playVideo) {
                videoRef.current.play()
            } else {
                videoRef.current.pause()
            }
        }
    }, [playVideo])

    const onMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.play()
        }
    }

    const onMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause()
        }
    }

    const videoOnClick = (event) => {
        if (fullscreenOnClick) {
            event.preventDefault()
            event.stopPropagation()
            if (videoRef.current.webkitEnterFullScreen) {
                videoRef.current.webkitEnterFullScreen()
                return
            }
            const fullscreen =
                videoRef.current.webkitRequestFullscreen ||
                videoRef.current.mozRequestFullScreen ||
                videoRef.current.msRequestFullscreen
            fullscreen?.call(videoRef.current)
        }
    }

    const imageOnClick = () => {
        if (!lightBoxOpen && fullscreenOnClick) {
            setLightBoxOpen(true)
        }
    }

    const renderContent = () => {
        return (
            <>
                {previewVideo ? (
                    <video
                        className={className || ''}
                        poster={previewImg}
                        onClick={videoOnClick}
                        ref={videoRef}
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                        preload={'none'}
                        muted
                        loop
                        controls={false}
                        playsInline
                    >
                        <source src={previewVideo + '#t=0.5'} />
                    </video>
                ) : (
                    <img
                        className={className || ''}
                        onClick={imageOnClick}
                        src={previewImg}
                        alt={name}
                    />
                )}

                {lightBoxOpen && (
                    <Lightbox
                        medium={previewImg}
                        large={previewImg}
                        alt={name}
                        onClose={() => setLightBoxOpen(false)}
                        hideDownload
                        hideZoom
                    />
                )}
            </>
        )
    }

    if (onlyContent) {
        return renderContent()
    }

    return (
        <div
            className={classnames(
                styles.media,
                fullscreenOnClick ? '' : styles.cover,
                className || '',
            )}
        >
            {renderContent()}
        </div>
    )
}
