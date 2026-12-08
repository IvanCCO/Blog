"use client";
/* eslint-disable */
// @ts-ignore
import mapboxgl from "mapbox-gl";
import { useState } from "react";
import { useDisclosure } from "@chakra-ui/react";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useLayoutEffect, useRef } from "react";
import Head from "next/head";
import MarkerModal from "../../../components/MarkerModal";
import { BackLink } from "../../../components/BackLink";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAP_TOKEN;

export default function World({ locations }) {
  const idStyle = [
    "marker-orange",
    "marker-blue",
    "marker-green",
    "marker-purple",
    "marker-red",
    "marker-white",
    "marker-yellow",
  ];

  // Ao chegar de outra página (ex.: pela home), sempre começa no topo, sem herdar o scroll anterior.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const mapContainer = useRef(null);
  const map = useRef(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedPost, setSelectedPost] = useState({
    url: null,
    place: null,
    history: null,
  });

  useEffect(() => {
    const initializeMap = async () => {
      if (map.current) return;

      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/ivanmedeiros/clr2ygbsu00vh01p5gftw3j4j",
        center: [-56.9, -13.35],
        zoom: 1,
      });

      locations.forEach((value, index) => {
        const el = document.createElement("div");
        el.className = `marker`;
        el.id = idStyle[index % idStyle.length];

        el.onclick = () => {
          console.log("Marker clicked:", value);

          if (value?.properties) {
            setSelectedPost({
              url: value.properties.url || null,
              place: value.properties.title || null,
              history: value.properties.description || null,
            });
          }
          onOpen();
        };

        new mapboxgl.Marker(el)
          .setLngLat(value.geometry.coordinates)
          .addTo(map.current);
      });
    };
    initializeMap();
  }, []);

  return (
    <>
      <Head>
        <link
          href="https://api.mapbox.com/mapbox-gl-js/v1.12.0/mapbox-gl.css"
          rel="stylesheet"
        />
      </Head>
      <main className="bg-he-background h-screen">
        <div>
          {/* Topo fixo: "Voltar" e o texto na mesma faixa, sempre à mão mesmo com o scroll do mapa */}
          <div className="fixed top-0 inset-x-0 z-10 px-5 py-4 text-white bg-transparent backdrop-blur-sm grid gap-2 items-center sm:grid-cols-[1fr_auto_1fr]">
            <div className="justify-self-start">
              <BackLink href="/" />
            </div>
            <h1 className="sr-only">Globo</h1>
            <p className="text-base leading-relaxed text-[var(--chakra-colors-text-reading)] sm:text-center">
              Lugares que já estive, eu vou conhecer o mundo, esse é meu sonho
            </p>
          </div>
          <div ref={mapContainer} className="w-screen h-screen" />
        </div>
        {selectedPost && (
          <MarkerModal post={selectedPost} isOpen={isOpen} onClose={onClose} />
        )}
      </main>
    </>
  );
}
/* eslint-enable */
