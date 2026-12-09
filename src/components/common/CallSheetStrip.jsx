import React from 'react';
import './CallSheetStrip.css';

export default function CallSheetStrip() {
  return (
    <div className="call-sheet" aria-hidden="true">
      <div className="call-sheet__inner container">
        <span className="exif-caption">UDAIPUR · JAIPUR · GOA · CHENNAI</span>
        <span className="call-sheet__dot" />
        <span className="exif-caption">WEDDINGS · PORTRAITS · STORIES</span>
      </div>
    </div>
  );
}
