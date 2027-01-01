function resetedge(edgeID) {
  if (edgeID) {
    var clickedEdge = edges.get(edgeID);
    clickedEdge.color = {
      color: "#808080",
      highlight: "#808080",
      highlightwidth: 0,
    };
    clickedEdge.width = 2.0;
    clickedEdge.selectionWidth = 0;
    edges.update(clickedEdge);
  }
}
function resetnode(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
      border: "#98CB3B",
      background: "white",
    };
    clickedNode.font = {
      color: "black",
    };
    nodes.update(clickedNode);
  }
}
function regen() {
  location.reload();
}
function reset() {
  for (var i = 0; i < dfs_exercise.order.length; i++) {
    resetnode(Number(dfs_exercise.order[i]));
  }
  dfs_exercise = new dfs_class();
  document.getElementById("Submit").disabled = true;
  document.getElementById("Submit").style.background = "grey";
  document.getElementById("ins").innerHTML =
    "Execution is reset. Select a source node for DFS.";
}
class dfs_class {
  constructor() {
    this.order = []; // nodes in the order the student clicked them
    this.done = 0;
  }
}
addedEdges = 0;
let dfs_exercise = new dfs_class();
var nodes = new vis.DataSet(a[graphIndex][0]);
var edges = new vis.DataSet(a[graphIndex][1]);
graphs[graphIndex]();
var container = document.getElementById("graph");
var data = {
  nodes: nodes,
  edges: edges,
};
var graph = new vis.Network(container, data, {});
handlers();
graph.setOptions({
  clickToUse: true,
  nodes: {
    borderWidth: 1,
    borderWidthSelected: 1,
    chosen: false,
    font: { color: "black" },
    shape: "circle",
    scaling: {
      label: {
        enabled: true,
        min: 35,
        max: 35,
      },
    },
    value: 1,
    color: {
      border: "#98CB3B",
      background: "#ffffff",
      highlight: {
        border: "#98CB3B",
        background: "#ffffff",
      },
      hover: {
        border: "#98CB3B",
        background: "#ffffff",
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
    font: { background: "white" },
    width: 2,
    labelHighlightBold: false,
    color: {
      inherit: false,
      color: "#808080",
      opacity: 2.0,
    },
    chosen: {
      inherit: false,
    },
    arrows: {
      to: { enabled: true, scaleFactor: 1, type: "arrow" },
      middle: { enabled: false, scaleFactor: 1, type: "arrow" },
      from: { enabled: false, scaleFactor: 1, type: "arrow" },
    },
    chosen: {},
    physics: false,
  },
});
var networkCanvas = document
  .getElementById("graph")
  .getElementsByTagName("canvas")[0];
function changeCursor(newCursorStyle) {
  networkCanvas.style.cursor = newCursorStyle;
}
function changeEventCursor(eventName, cursorType) {
  graph.on(eventName, function () {
    changeCursor(cursorType);
  });
}
graph.on("hoverNode", function () {
  changeCursor("pointer");
});
graph.on("blurNode", function () {
  changeCursor("default");
});
graph.on("hoverEdge", function () {
  changeCursor("default");
});
graph.on("blurEdge", function () {
  changeCursor("default");
});
graph.on("dragStart", function () {
  changeCursor("grabbing");
});
graph.on("dragging", function () {
  changeCursor("grabbing");
});
graph.on("dragEnd", function () {
  changeCursor("grab");
});
document.getElementById("Submit").disabled = true;
document.getElementById("Submit").style.background = "grey";
function clickednode(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
      border: "#B22222",
      background: "#98CB3B",
    };
    clickedNode.font = {
      color: "white",
    };
    nodes.update(clickedNode);
  }
}

function clickednode1(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    clickedNode.color = {
      border: "black",
      background: "  #288ec8",
    };
    clickedNode.font = {
      color: "white",
    };
    nodes.update(clickedNode);
  }
}

function clickednodeid(nodeID) {
  if (nodeID) {
    var clickedNode = nodes.get(nodeID);
    nodes.update(clickedNode);
    return clickedNode.label;
  }
}

// Check the whole sequence: each node must be an unvisited neighbour of the
// node where DFS continues (after backtracking), and every node reachable
// from the source must be included
function checkSequence(order) {
  var visited = {};
  var path = [order[0]];
  visited[order[0]] = true;
  for (var i = 1; i < order.length; i++) {
    var v = order[i];
    var t = dfsContinueIndex(path, visited);
    if (t == -1) {
      return (
        "Node <b>" + v + "</b> (position " + (i + 1) +
        ") cannot be reached: all nodes reachable from the source were already visited."
      );
    }
    var top = path[t];
    if (dfsUnvisitedNeighbours(top, visited).indexOf(v) == -1) {
      return (
        "Node <b>" + v + "</b> (position " + (i + 1) +
        ") cannot come next. At that point DFS must visit an unvisited neighbour of <b>" +
        top + "</b>."
      );
    }
    path = path.slice(0, t + 1);
    path.push(v);
    visited[v] = true;
  }
  if (dfsContinueIndex(path, visited) != -1) {
    var missing = g.nodes.filter(function (n) {
      return !visited[n] && g.dfs_check_reachable(order[0], n);
    });
    return (
      "The sequence is incomplete: node(s) <b>" + missing.join(", ") +
      "</b> are reachable from the source but are not in your sequence."
    );
  }
  return "";
}

function submit() {
  if (dfs_exercise.done == 1 || dfs_exercise.order.length == 0) {
    return;
  }
  dfs_exercise.done = 1;
  document.getElementById("Submit").disabled = true;
  document.getElementById("Submit").style.background = "grey";
  var problem = checkSequence(dfs_exercise.order);
  var ins = document.getElementById("ins");
  ins.innerHTML = "Your sequence: <b>" + dfs_exercise.order.join(", ") + "</b>";
  if (problem) {
    ins.innerHTML +=
      "<br>Incorrect! " + problem + "<br>Click <b>Reset</b> to try again.";
  } else {
    ins.innerHTML += "<br>Correct! This is a valid DFS order from node <b>" +
      dfs_exercise.order[0] + "</b>.";
  }
}
graph.on("click", function (params) {
  if (params["nodes"]["0"] === undefined) {
    return;
  }
  var id = params["nodes"]["0"];
  var v = String(id);
  var ins = document.getElementById("ins");
  if (dfs_exercise.done == 1) {
    ins.innerHTML +=
      "<br>Click <b>Reset</b> or <b>New graph</b> to try again.";
    return;
  }
  if (dfs_exercise.order.indexOf(v) != -1) {
    ins.innerHTML =
      "Node <b>" + v + "</b> is already in your sequence: <b>" +
      dfs_exercise.order.join(", ") + "</b>";
    return;
  }
  dfs_exercise.order.push(v);
  if (dfs_exercise.order.length == 1) {
    clickednode1(id);
    document.getElementById("Submit").disabled = false;
    document.getElementById("Submit").style.background = "#288ec8";
  } else {
    clickednode(id);
  }
  ins.innerHTML =
    "Source node: <b>" + dfs_exercise.order[0] + "</b><br>Your sequence: <b>" +
    dfs_exercise.order.join(", ") +
    "</b><br>Click the next node, or <b>Submit</b> when your sequence is complete.";
});
function handlers() {
  document.getElementById("reset").onclick = function () {
    reset();
  };
  document.getElementById("New_graph").onclick = function () {
    regen();
  };
  document.getElementById("Submit").onclick = function () {
    submit();
  };
}
