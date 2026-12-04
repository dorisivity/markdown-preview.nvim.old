
export const renderPlotly = () => {
  let list = document.querySelectorAll('div.plotly')
  console.error("Rendering Plotly...")
  if (!list) {
    return
  }
  list.forEach(item => {
    try {
      let pltArgs = JSON.parse(item.textContent)
      item.className = ''
      item.textContent = ''
      let data = pltArgs.data
      let layout = pltArgs.layout
      window.Plotly.newPlot(item, data, layout);
    } catch (e) {
      console.error(`Parse plotly Error: ${e}`)
    }
  })
  list = null
}

const PlotlyPlugin = (md) => {
  const origin = md.renderer.rules.fence.bind(md.renderer.rules);
  md.renderer.rules.fence = (tokens, idx, options, env, slf) => {
    const token = tokens[idx];
    try {
      if (typeof token.info === "string" && token.info.trim() === 'plotly') {
        const code = token.content.trim();
        return `<div class='plotly'>${code}</div>`
      }
    } catch (e) {
      console.error(`Parse plotly Error: ${e}`)
    }
    return origin(tokens, idx, options, env, slf);
  };
};
export default PlotlyPlugin;
