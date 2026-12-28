import React, { useContext, useEffect } from 'react'
import { ContentImageViewerStyles, ImageViewerContainerStyles } from './ImageViewerStyles'
import { AiFillCloseCircle } from 'react-icons/ai';
import { GlobalContext } from '../../../Context/GlobalContext';
import TransitionContainer from '../../molecules/TransitionContainer/TransitionContainer';

const ImageViewer = () => {
  const { isOpenViewer, setIsOpenViewer, imageView } = useContext(GlobalContext);

  useEffect(() => {
    document.body.style.overflow = isOpenViewer ? "hidden" : "visible";
  }, [isOpenViewer]);

  return (
    <TransitionContainer>
      <ImageViewerContainerStyles isOpenViewer={isOpenViewer}>
        <span className='closeViewerContainer' onClick={() => setIsOpenViewer(false)}>
          <AiFillCloseCircle className='iconClose' />
        </span>
        {imageView && <ContentImageViewerStyles src={imageView} alt="Vista previa del proyecto" />}
      </ImageViewerContainerStyles>
    </TransitionContainer>
  )
}

export default ImageViewer
