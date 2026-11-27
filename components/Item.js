"use client";
import React from "react";
import { IconButton } from "@material-tailwind/react";

function Item({ data }) {
  let preview = data.preview !== "" ? data.preview : data.url;

  // Extrae fecha del título (formatos: DD/MM/YY o DD/MM/YYYY)
  const dateMatch = data.title.match(/(\d{1,2}\/\d{1,2}\/\d{2,4})/);
  const dateStr = dateMatch ? dateMatch[1] : null;

  // Limpia el título quitando la fecha
  const cleanTitle = data.title
    .replace(/\s*\d{1,2}\/\d{1,2}\/\d{2,4}/, "")
    .trim();

  return (
    <div className="h-full flex flex-col shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="bg-gray-100 h-[8rem] md:h-[12rem] flex-shrink-0 overflow-hidden">
        <a href={data.url} target="_blank">
          <img
            className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
            src={preview}
          />
        </a>
      </div>
      <div className="flex justify-between items-start px-3 py-3 bg-[#F2F2F2] flex-1 min-h-[4rem]">
        <div className="flex flex-col flex-1 pr-2">
          <a
            href={data.url}
            target="_blank"
            className="font-itc-franklin text-xs md:text-sm leading-tight line-clamp-2 hover:underline"
            title={data.title}
          >
            {cleanTitle}
          </a>
          {dateStr && (
            <span className="text-[10px] text-gray-400 mt-1 font-itc-franklin">
              Updated: {dateStr}
            </span>
          )}
        </div>
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0"
          aria-label={`Descargar ${cleanTitle}`}
        >
          <IconButton
            variant="text"
            className="rounded-full w-9 h-9 bg-transparent text-gray-900 shadow-none hover:bg-transparent hover:shadow-none active:bg-transparent focus:bg-transparent hover:text-blue-600 transition-colors duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
          </IconButton>
        </a>
      </div>
    </div>
  );
}

export default Item;
