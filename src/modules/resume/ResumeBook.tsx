import { useRef, useState, type ComponentRef } from "react";
import { useTranslation } from "react-i18next";
import HTMLFlipBook from "react-pageflip";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { ResumeFooter } from "./ResumeFooter";
import { ResumeNavigation } from "./ResumeNavigation";
import { ResumeZoomControls } from "./ResumeZoomControls";
import type { ResumeFile } from "./resumeFiles";

const pageHeight = 883;
const maxScale = 3;

interface ResumeBookProps {
  pages: string[];
  aspectRatio: number;
  file: ResumeFile;
}

export function ResumeBook({ pages, aspectRatio, file }: ResumeBookProps) {
  const { t } = useTranslation();
  const book = useRef<ComponentRef<typeof HTMLFlipBook>>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const pageWidth = pageHeight * aspectRatio;
  const spreadRatio = 2 * aspectRatio;
  const isZoomed = scale > 1;
  const pageElements = pages.map((source, index) => (
    <div className="bg-white" key={index + 1}>
      <img
        className="h-full w-full object-contain"
        src={source}
        alt={t("resume.pageAlt", { page: index + 1 })}
        draggable={false}
      />
    </div>
  ));

  if (pages.length % 2 === 1) {
    pageElements.push(<div key="blank" className="bg-white" aria-hidden="true" />);
  }

  return (
    <TransformWrapper
      minScale={1}
      maxScale={maxScale}
      wheel={{ disabled: true }}
      doubleClick={{ disabled: true }}
      panning={{ disabled: !isZoomed }}
      onTransform={(_, state) => setScale(state.scale)}>
      <div
        className="resume-spread"
        style={{
          aspectRatio: spreadRatio,
          width: `min(100%, calc(var(--resume-page-height) * ${spreadRatio}))`
        }}>
        <TransformComponent
          wrapperStyle={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0
          }}
          contentStyle={{ width: "100%", height: "100%" }}>
          <HTMLFlipBook
            key={`${pageWidth}x${pageHeight}`}
            ref={book}
            className={
              isZoomed ? "resume-book pointer-events-none" : "resume-book"
            }
            style={{}}
            width={pageWidth}
            height={pageHeight}
            size="stretch"
            minWidth={1}
            maxWidth={pageWidth}
            minHeight={1}
            maxHeight={pageHeight}
            startPage={pageIndex}
            drawShadow
            flippingTime={450}
            usePortrait={false}
            startZIndex={0}
            autoSize={false}
            maxShadowOpacity={0.25}
            showCover={false}
            mobileScrollSupport
            clickEventForward
            useMouseEvents
            swipeDistance={30}
            showPageCorners
            disableFlipByClick={false}
            renderOnlyPageLengthChange
            onFlip={({ data }) => setPageIndex(Number(data))}>
            {pageElements}
          </HTMLFlipBook>
        </TransformComponent>
      </div>
      <ResumeFooter file={file}>
        <ResumeNavigation
          pageIndex={pageIndex}
          pageCount={pages.length}
          onPrevious={() => book.current?.pageFlip()?.flipPrev()}
          onNext={() => book.current?.pageFlip()?.flipNext()}
        />
        <ResumeZoomControls scale={scale} maxScale={maxScale} />
      </ResumeFooter>
    </TransformWrapper>
  );
}
