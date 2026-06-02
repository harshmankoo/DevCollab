const requireWorkspace = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not Authorized" });
  }

  if (!req.user.workspaceId) {
    return res.status(403).json({ message: "Workspace required. Please create or join a workspace." });
  }

  next();
};

export default requireWorkspace;
