'use client'

import { Component, type ReactNode } from 'react'
import { reportWebGLFailure } from './useStaticLayout'

// Keeps a failing 3D scene from taking the whole page down; the sections then drop to their plain layout
export default class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    reportWebGLFailure()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
