import React from 'react';
import './MarketSummary.scss';

export default function MarketSummary() {
  return (
    <div className="market-summary-container">
      <div className="mobile-tabs-container">
        <button className="tab-active">America</button>
        <button className="tab-inactive">Europe</button>
      </div>
      <div className="divider"></div>
      
      <div className="market-regions-wrapper">
        <div className="market-region">
          <div className="region-title">America</div>
          <div className="market-table-container">
            <table className="market-table">
              <thead className="market-thead">
                <tr className="market-tr-head">
                  <th className="market-th-symbol">Symbol</th>
                  <th className="market-th-last">Last</th>
                  <th className="market-th-change">Change</th>
                </tr>
              </thead>
              <tbody className="market-tbody">
                <tr className="market-tr">
                  <td className="market-td-symbol">
                    <div className="symbol-info">
                      <span className="symbol-id">COMP</span>
                      <span className="symbol-name">Nasdaq Composite Index</span>
                    </div>
                  </td>
                  <td className="market-td-last">26,182.73</td>
                  <td className="market-td-change-negative">
                    <div className="change-info-negative">
                      <span>-87.63</span>
                      <span>-0.33%</span>
                    </div>
                  </td>
                </tr>
                <tr className="market-tr-border-bottom">
                  <td className="market-td-symbol-alt">
                    <div className="symbol-info">
                      <span className="symbol-id">NDX</span>
                      <span className="symbol-name">Nasdaq-100</span>
                    </div>
                  </td>
                  <td className="market-td-last-alt">29,203.88</td>
                  <td className="market-td-change-negative-alt">
                    <div className="change-info-negative">
                      <span>-93.82</span>
                      <span>-0.32%</span>
                    </div>
                  </td>
                </tr>
                <tr className="market-tr-border-bottom">
                  <td className="market-td-symbol">
                    <div className="symbol-info">
                      <span className="symbol-id">NQUS500LC</span>
                      <span className="symbol-name">Nasdaq Us 500 Large Cap</span>
                    </div>
                  </td>
                  <td className="market-td-last">3,838.26</td>
                  <td className="market-td-change-negative">
                    <div className="change-info-negative">
                      <span>-10.79</span>
                      <span>-0.28%</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="market-region">
          <div className="region-title">Europe</div>
          <div className="market-table-container">
            <table className="market-table">
              <thead className="market-thead">
                <tr className="market-tr-head">
                  <th className="market-th-symbol">Symbol</th>
                  <th className="market-th-last">Last</th>
                  <th className="market-th-change">Change</th>
                </tr>
              </thead>
              <tbody className="market-tbody">
                <tr className="market-tr">
                  <td className="market-td-symbol">
                    <div className="symbol-info">
                      <span className="symbol-id">OMXN40</span>
                      <span className="symbol-name">Omx Nordic 40</span>
                    </div>
                  </td>
                  <td className="market-td-last">2,657.99</td>
                  <td className="market-td-change-positive">
                    <div className="change-info-positive">
                      <span>+13.11</span>
                      <span>+0.50%</span>
                    </div>
                  </td>
                </tr>
                <tr className="market-tr-border-bottom-europe">
                  <td className="market-td-symbol-alt">
                    <div className="symbol-info">
                      <span className="symbol-id">OMXS30</span>
                      <span className="symbol-name">Omx Stockholm 30 Index</span>
                    </div>
                  </td>
                  <td className="market-td-last-alt">3,115.98</td>
                  <td className="market-td-change-positive-alt">
                    <div className="change-info-positive">
                      <span>+16.48</span>
                      <span>+0.53%</span>
                    </div>
                  </td>
                </tr>
                <tr className="market-tr-border-bottom-europe">
                  <td className="market-td-symbol">
                    <div className="symbol-info">
                      <span className="symbol-id">OMXH25</span>
                      <span className="symbol-name">Omx Helsinki 25</span>
                    </div>
                  </td>
                  <td className="market-td-last">6,407.59</td>
                  <td className="market-td-change-positive">
                    <div className="change-info-positive">
                      <span>+21.82</span>
                      <span>+0.34%</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
