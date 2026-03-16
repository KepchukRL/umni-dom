import React from 'react';
import LampWidget from '../Widgets/LampWidget';
import SocketWidget from '../Widgets/SocketWidget';
import WetWidget from '../Widgets/WetWidget';
import MovingWidget from '../Widgets/MovingWidget';
import WattmetrWidget from '../Widgets/WattmetrWidget';
import BatteryWidget from '../Widgets/BatteryWidget';
import LockWidget from '../Widgets/LockWidget';
import styles from './WidgetsGrid.module.css';

const WidgetsGrid = ({ widgets, onRemove }) => {
  const renderWidget = (widget) => {
    const commonProps = {
      key: widget.id,
      id: widget.id,
      name: widget.name,
      onRemove: () => onRemove(widget.id),
      data: widget
    };

    switch (widget.type) {
      case 'Лампа':
        return <LampWidget {...commonProps} initialBrightness={widget.brightness} initialWarmth={widget.warmness} />;
      case 'Розетка':
        return <SocketWidget {...commonProps} />;
      case 'Влажность':
        return <WetWidget {...commonProps} />;
      case 'Датчик движения':
        return <MovingWidget {...commonProps} showLastMotion={widget.showLastMotion} />;
      case 'Потребление':
        return <WattmetrWidget {...commonProps} />;
      case 'Ёмкость аккумулятора':
        return <BatteryWidget {...commonProps} capacity={widget.batteryCapacity} />;
      case 'Замок':
        return <LockWidget {...commonProps} pin={widget.pin} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.widgetsGrid}>
      {widgets.map(renderWidget)}
    </div>
  );
};

export default WidgetsGrid;