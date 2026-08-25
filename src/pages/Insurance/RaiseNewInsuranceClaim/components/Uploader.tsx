import styled from "styled-components";
import { AiOutlineCloseCircle, AiOutlineUpload } from "react-icons/ai";
import React from "react";

interface ImageProps {
    borderRadius?: string;
}

const Image = styled.img<ImageProps>`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border-radius: ${(p) => p.borderRadius || "5px"};
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    opacity: 0.8;
  }
`;
interface ContainerProps {
    borderRadius?: string;
    width: string;
    height: string;
}
const Container = styled.div<ContainerProps>`
  position: relative;
  width: ${(p) => p.width};
  height: ${(p) => p.height};
  border-radius: ${(p) => p.borderRadius || "5px"};
`;


interface CloseButtonContainerProps {
    size?: number;
}
const CloseButtonContainer = styled.div<CloseButtonContainerProps>`
  position: absolute;
  right: 0;
  background: white;
  border-radius: 100%;
  width: ${(p) => (p.size ? `${p.size}px` : "20px")};
  height: ${(p) => (p.size ? `${p.size}px` : "20px")};
  cursor: pointer;
`;

interface UploadItemProps extends ContainerProps {
    src: string;
    text: string;
    closeSize?: number;
    onRemove?: (e: React.MouseEvent<HTMLDivElement>) => void | undefined;
}
export function UploadItem({
    src,
    text,
    onRemove,
    width,
    height,
    borderRadius,
    closeSize
}: UploadItemProps) {
    return (
        <Container width={width} height={height} borderRadius={borderRadius}>
            <Image src={src} alt={text} borderRadius={borderRadius} />
            <CloseButtonContainer size={closeSize ?? 20} onClick={onRemove}>
                <AiOutlineCloseCircle size={closeSize ?? 20} color={"#ff0011"} />
            </CloseButtonContainer>
        </Container>
    );
}

const UploadContainer = styled.label`
  background: #ffffff;
  padding: 0.4rem;
  border-radius: 0.3rem;
  display: flex;
  border: 1px solid #ccd2dd;
  cursor: pointer;
  transition: all 0.3s ease;
  align-items: center;
  &:hover {
    background: #ccd2dd22;
  }
`;
const FileContainer = styled.div`
  flex: 2;
  max-width: 97%;
  display: flex;
  gap: 1rem;
`;
const RightIconContainer = styled.div`
  flex: 0.2;
  max-width: 10%;
`;

const InfoText = styled.span`
  color: #333;
  font-weight: 500;
`;

const ActualInput = styled.input`
  opacity: 0;
  display: none;
`;

export interface Item {
    id: string;
    url: string;
    name: string;
}

interface UploadProps {
    closeSize?: number;
    itemSize?: string;
    onUpload?: (fileList: FileList | null) => void;
    onItemClose?: (file: Item, files: Item[], e: React.MouseEvent<HTMLDivElement>) => void;
    text: string;
    items: Item[];
}
function _Upload({
    items,
    text,
    onUpload,
    onItemClose,
    itemSize,
    closeSize
}: UploadProps) {
    function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
        onUpload && onUpload(e.target.files);
    }

    return (
        <UploadContainer htmlFor="file-upload">
            <FileContainer>
                {text && !items?.length ? (
                    <InfoText>{text}</InfoText>
                ) : (
                    items.map((file) => {
                        return (
                            <UploadItem
                                key={file.id}
                                src={file.url}
                                text={file.name}
                                width={itemSize ?? "46px"}
                                height={itemSize ?? "39px"}
                                closeSize={closeSize}
                                onRemove={(e) => onItemClose && onItemClose(file, items, e)}
                            />
                        );
                    })
                )}
            </FileContainer>
            <RightIconContainer>
                <AiOutlineUpload size={20} />
            </RightIconContainer>
            <ActualInput
                onChange={handleUpload}
                id={"file-upload"}
                type={"file"}
                multiple
            />
        </UploadContainer>
    );
}
const Upload = React.memo(_Upload);
export { Upload };