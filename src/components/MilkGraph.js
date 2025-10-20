import React, {useEffect, useState} from 'react';
import milk_data from '../assets/milk_data';
import './MilkGraph.css';

function comparisonSentence(milkType1, milkType2, ratio, key) {
    console.log(milkType1, milkType2, ratio, key)

    if (key === 'Land Use ') {
        return (
            <p className="comparison-text"><b>{milkType1}</b> uses <b className="ratio-highlight">{ratio}x</b> more land than <b>{milkType2}</b> milk.</p>
        )
    } else if (key === 'Water Use ') {
        return (
            <p className="comparison-text"><b>{milkType1}</b> uses <b className="ratio-highlight">{ratio}x</b> more water than <b>{milkType2}</b> milk.</p>
        )
    } else if (key === 'Greenhouse Gas Emissions ') {
        return (
            <p className="comparison-text"><b>{milkType1}</b> emits <b className="ratio-highlight">{ratio}x</b> more greenhouse gases than <b>{milkType2}</b> milk.</p>
        )
    } else if (key === 'Eutrophication ') {
        return (
            <p className="comparison-text"><b>{milkType1}</b> produces <b className="ratio-highlight">{ratio}x</b> more acidic runoff than <b>{milkType2}</b> milk.</p>
        )
    }
}

function MilkGraph({ milkType1, milkType2, className}) {
    const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => setViewportWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const data1 = milk_data[milkType1];
    const data2 = milk_data[milkType2];

    if (!data1 || !data2) {
        return <p>No data available for {milkType1} or {milkType2}</p>;
    }

    return (
        <div className="milk-graph-wrapper">
            {Object.keys(data1).map((key) => {
                const maxValue = Math.max(data1[key], data2[key]);
                const maxBarWidth = viewportWidth > 600 ? viewportWidth * 0.5 : viewportWidth * 0.65;
                const scale = maxBarWidth / maxValue;

                const value1 = data1[key] * scale;
                const value2 = data2[key] * scale;

                const capitalisedMilkType1 =
                    milkType1.charAt(0).toUpperCase()
                    + milkType1.slice(1)
                const capitalisedMilkType2 =
                    milkType2.charAt(0).toUpperCase()
                    + milkType2.slice(1)
                const firstBar = { name : capitalisedMilkType1, value: value1, label: `${data1[key]}`, color: 'wheat' };
                const secondBar = { name : capitalisedMilkType2, value: value2, label: `${data2[key]}`, color: 'goldenrod' };

                const keyString = key.slice(0, key.indexOf('('))
                const ratio = value1 / value2;
                const ratioFormatted = ratio >= 1 ? ratio.toFixed(1) : (1 / ratio).toFixed(1);
                const isGreater = ratio >= 1;
                const comparisonStatement = isGreater ?
                    comparisonSentence(capitalisedMilkType1, milkType2, ratioFormatted, keyString) :
                    comparisonSentence(capitalisedMilkType2, milkType1, ratioFormatted, keyString);

                const barHeight = viewportWidth > 600 ? 40 : 30;

                return (
                    <div className={`metric-section ${className}`} key={key}>
                        <h3 className="metric-title">{key}</h3>
                        <div className="bar-chart-container">
                            <div className="bar-row">
                                <span className="bar-label">{firstBar.name}</span>
                                <div className="bar-wrapper">
                                    <div
                                        className="bar"
                                        style={{
                                            width: `${value1}px`,
                                            backgroundColor: firstBar.color,
                                            height: `${barHeight}px`
                                        }}
                                    />
                                    <span className="bar-value">{firstBar.label}</span>
                                </div>
                            </div>
                            <div className="bar-row">
                                <span className="bar-label">{secondBar.name}</span>
                                <div className="bar-wrapper">
                                    <div
                                        className="bar"
                                        style={{
                                            width: `${value2}px`,
                                            backgroundColor: secondBar.color,
                                            height: `${barHeight}px`
                                        }}
                                    />
                                    <span className="bar-value">{secondBar.label}</span>
                                </div>
                            </div>
                        </div>
                        {comparisonStatement}
                    </div>
                );
            })}
        </div>
    );
}

export default MilkGraph;
