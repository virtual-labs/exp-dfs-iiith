function resetedge(edgeID) {
  if (edgeID) {
    var clickedEdge = edges.get(edgeID)
    clickedEdge.color = {
      color: '#808080',
      highlight: '#808080',
      highlightwidth: 0,
    }
    clickedEdge.width = 2.0
    clickedEdge.selectionWidth = 0
    edges.update(clickedEdge)
  }
}
function resetnode(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID)
    clickedNode.color = {
      border: '#98CB3B',
      background: 'white',
    }
    clickedNode.font = {
      color: 'black',
    }
    nodes.update(clickedNode)
  }
}
function regen() {
  location.reload()
}
function reset() {
  for (var i = 0; i < dfs_practice.order.length; i++) {
    resetnode(Number(dfs_practice.order[i]))
  }
  dfs_practice = new dfs_class()
  document.getElementById('ins').innerHTML =
    'Execution is reset, select a source node for DFS'
}
class dfs_class {
  constructor() {
    this.path = [] // current DFS path from the source
    this.visited = {}
    this.order = [] // nodes in the order they were visited
    this.done = 0
  }
}
addedEdges = 0
let dfs_practice = new dfs_class()
var nodes = new vis.DataSet(a[graphIndex][0])
var edges = new vis.DataSet(a[graphIndex][1])
graphs[graphIndex]()
var container = document.getElementById('graph')
var data = {
  nodes: nodes,
  edges: edges,
}
var graph = new vis.Network(container, data, {})
handlers()
graph.setOptions({
  clickToUse: true,
  nodes: {
    borderWidth: 1,
    borderWidthSelected: 1,
    chosen: false,
    font: { color: 'black' },
    shape: 'circle',
    scaling: {
      label: {
        enabled: true,
        min: 35,
        max: 35,
      },
    },
    value: 1,
    color: {
      border: '#98CB3B',
      background: '#ffffff',
      highlight: {
        border: '#98CB3B',
        background: '#ffffff',
      },
      hover: {
        border: '#98CB3B',
        background: '#ffffff',
      },
    },
  },
  interaction: {
    dragView: false,
    zoomView: false,
    selectConnectedEdges: false,
    hover: true,
    hoverConnectedEdges: false,
    keyboard: {
      enabled: true,
      bindToWindow: true,
    },
    navigationButtons: true,
    zoomView: false,
  },
  physics: {
    enabled: false,
    stabilization: false,
  },
  edges: {
    scaling: {
      min: 1,
      max: 3,
      label: {
        enabled: true,
        min: 20,
        max: 20,
      },
    },
    hoverWidth: 0,
    value: 1,
    selectionWidth: 0,
    font: { background: 'white' },
    width: 2,
    labelHighlightBold: false,
    color: {
      inherit: false,
      color: '#808080',
      opacity: 2.0,
    },
    chosen: {
      inherit: false,
    },
    arrows: {
      to: { enabled: true, scaleFactor: 1, type: 'arrow' },
      middle: { enabled: false, scaleFactor: 1, type: 'arrow' },
      from: { enabled: false, scaleFactor: 1, type: 'arrow' },
    },
    chosen: {},
    physics: false,
  },
})
var networkCanvas = document
  .getElementById('graph')
  .getElementsByTagName('canvas')[0]
function changeCursor(newCursorStyle) {
  networkCanvas.style.cursor = newCursorStyle
}
function changeEventCursor(eventName, cursorType) {
  graph.on(eventName, function () {
    changeCursor(cursorType)
  })
}
graph.on('hoverNode', function () {
  changeCursor('pointer')
})
graph.on('blurNode', function () {
  changeCursor('default')
})
graph.on('hoverEdge', function () {
  changeCursor('default')
})
graph.on('blurEdge', function () {
  changeCursor('default')
})
graph.on('dragStart', function () {
  changeCursor('grabbing')
})
graph.on('dragging', function () {
  changeCursor('grabbing')
})
graph.on('dragEnd', function () {
  changeCursor('grab')
})
function clickednode(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID)
    clickedNode.color = {
      border: '#B22222',
      background: '#98CB3B',
    }
    clickedNode.font = {
      color: 'white',
    }
    nodes.update(clickedNode)
  }
}

function clickednode1(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID)
    clickedNode.color = {
      border: 'black',
      background: ' #2C9AD1',
    }
    clickedNode.font = {
      color: 'white',
    }
    nodes.update(clickedNode)
  }
}

function clickednodeid(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID)
    nodes.update(clickedNode)
    return clickedNode.label
  }
}

function orderText() {
  return dfs_practice.order.join(', ')
}

graph.on('click', function (params) {
  if (params['nodes']['0'] === undefined) {
    return
  }
  var id = params['nodes']['0']
  var v = String(id)
  var st = dfs_practice
  var ins = document.getElementById('ins')
  if (st.done == 1) {
    ins.innerHTML =
      'DFS is already done. DFS order: <b>' + orderText() +
      '</b><br>Click <b>Reset</b> or <b>New graph</b> to practise again.'
    return
  }
  // First click: the source node
  if (st.path.length == 0) {
    st.path = [v]
    st.visited[v] = true
    st.order = [v]
    clickednode1(id)
    if (dfsContinueIndex(st.path, st.visited) == -1) {
      st.done = 1
      ins.innerHTML =
        'Node <b>' + v + '</b> has no neighbours, so DFS is done.'
    } else {
      ins.innerHTML =
        'Now perform DFS with source node <b>' + v +
        '</b>: select an unvisited neighbour of <b>' + v + '</b>.'
    }
    return
  }
  if (st.visited[v]) {
    ins.innerHTML =
      'Node <b>' + v + '</b> is already visited. Select an unvisited node.'
    return
  }
  var t = dfsContinueIndex(st.path, st.visited)
  var top = st.path[t]
  if (dfsUnvisitedNeighbours(top, st.visited).indexOf(v) == -1) {
    if (t == st.path.length - 1) {
      ins.innerHTML =
        'Node <b>' + v + '</b> is incorrect. Select an unvisited neighbour of <b>' +
        top + '</b>.'
    } else {
      ins.innerHTML =
        'Node <b>' + v + '</b> is incorrect. Backtrack to <b>' + top +
        '</b>, the most recent node on the current path that still has an unvisited neighbour, and select one of its unvisited neighbours.'
    }
    return
  }
  // Correct: backtrack to top, then visit v
  st.path = st.path.slice(0, t + 1)
  st.path.push(v)
  st.visited[v] = true
  st.order.push(v)
  clickednode(id)
  var nt = dfsContinueIndex(st.path, st.visited)
  if (nt == -1) {
    st.done = 1
    ins.innerHTML =
      'Node <b>' + v + '</b> is visited. All nodes reachable from the source are visited, so DFS is done!<br>DFS order: <b>' +
      orderText() + '</b>'
  } else if (nt == st.path.length - 1) {
    ins.innerHTML =
      'Node <b>' + v + '</b> is visited. Now select an unvisited neighbour of <b>' +
      v + '</b>.'
  } else {
    ins.innerHTML =
      'Node <b>' + v + '</b> is visited. It has no unvisited neighbours, so backtrack to <b>' +
      st.path[nt] +
      '</b> (the most recent node on the current path with an unvisited neighbour) and select one of its unvisited neighbours.'
  }
})
function handlers() {
  document.getElementById('reset').onclick = function () {
    reset()
  }
  document.getElementById('New_graph').onclick = function () {
    regen()
  }
}
