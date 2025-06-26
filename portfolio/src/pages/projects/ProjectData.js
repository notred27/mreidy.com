// Projects.js (or projectData.js)

import urabot from '../../assets/projectPreview/urabot.png';
import aigc from '../../assets/projectPreview/AIGC.png';
import urready from '../../assets/projectPreview/urready.png';
import fileshare from '../../assets/projectPreview/fileshare.PNG';
import graph from '../../assets/projectPreview/graph.png';
import placeholder from '../../assets/projectPreview/name.png';

import fone from '../../assets/projectPreview/fone.png';
import maggle from '../../assets/projectPreview/maggle.png';
import wrapped from '../../assets/projectPreview/wrapped.png';
import mreidy from '../../assets/projectPreview/mreidy.png';

import coremera from '../../assets/projectPreview/coremera.png';
import flame from '../../assets/projectPreview/flame-gif.gif';
import underPressure from '../../assets/projectPreview/under-pressure.gif';
import turingTrouble from '../../assets/projectPreview/tt.png';
import twoTris from '../../assets/projectPreview/tris-logo.png';
import catan from '../../assets/projectPreview/catan.png';

export const applications = [
  { path: "urabot", image: urabot, title: "URaBot", tags: ["ManifestV3", "Flask", "Pytorch", "Docker", "HuggingFace", "HTML/CSS", "JavaScript", "Web Scraping"] },
  { path: "aigc", image: aigc, title: "AI Image Classifier", tags: ["MATLAB", "Resnet-50 (CNN)", "Deep Learning"] },
  { path: "urready", image: urready, title: "URReady", tags: ["Python", "Selenium", "Tkinter", "Web Scraping"] },
  { path: "fileshare", image: fileshare, title: "Simple Fileshare", tags: ["Python", "HTML/CSS", "TCP/IP Sockets", "Figma"] },
  { path: "graph", image: graph, title: "Percolation Visualizer", tags: ["Python", "Matplotlib"] },
  { path: "mandelbrot", image: placeholder, title: "Mandelbrot Visualizer", tags: ["Java", "Swing"] },
  { path: "notes-app", image: placeholder, title: "Notes App", tags: ["Java", "Swing"] },
];

export const websites = [
  { path: "fone", image: fone, title: "Fone", tags: ["React", "Firebase", "Google Auth", "HTML/CSS", "JavaScript", "Figma"] },
  { path: "maggle", image: maggle, title: "Maggle", tags: ["React", "Spotify API", "Figma", "HTML/CSS", "JavaScript"] },
  { path: "rifting-wrapped", image: wrapped, title: "Rifting Wrapped", tags: ["React", "MongoDB (Atlas)", "Riot API", "Figma", "HTML/CSS", "JavaScript"] },
  { path: "movie-mash", image: placeholder, title: "Movie Mash", tags: ["PHP", "MySQL", "Figma", "JavaScript", "HTML/CSS"] },
  { path: "mreidy", image: mreidy, title: "mreidy.com", tags: ["React", "AWS Amplify", "Figma", "HTML/CSS", "JavaScript"] },
];

export const games = [
  { path: "coremera", image: coremera, title: "Coremera", tags: ["Godot", "C#", "Blender"] },
  { path: "flames-legacy", image: flame, title: "Flame's Legacy", tags: ["Godot", "GDScript", "Blender"] },
  { path: "under-pressure", image: underPressure, title: "Under Pressure", tags: ["Godot", "GDScript", "Blender"] },
  { path: "turing-trouble", image: turingTrouble, title: "Turing Trouble", tags: ["Unity", "C#"] },
  { path: "two-tris", image: twoTris, title: "2-Tris", tags: ["Python", "PyGame"] },
  { path: "catan", image: catan, title: "Catan", tags: ["Python", "PyGame", "TCP/IP Sockets", "Figma"] },
];
