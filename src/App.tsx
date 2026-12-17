/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider, useData } from './context/DataContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { WelcomeBanner } from './components/WelcomeBanner';
import { DeveloperDrawer } from './components/DeveloperDrawer';
import { DataImportTab } from './components/DataImportTab';
import { ExecutiveSummaryTab } from './components/ExecutiveSummaryTab';
import { CustomerIntelligenceTab } from './components/CustomerIntelligenceTab';
import { ProductPerformanceTab } from './components/ProductPerformanceTab';
import { PredictionsTrendsTab } from './components/PredictionsTrendsTab';
import { DatasetExplorerTab } from './components/DatasetExplorerTab';
import { DataQualityAuditTab } from './components/DataQualityAuditTab';
import { SchemaERDTab } from './components/SchemaERDTab';
import { ExploratoryProfilingTab } from './components/ExploratoryProfilingTab';
import { PipelineRunnerTab } from './components/PipelineRunnerTab';
import { DataDictionaryTab } from './components/DataDictionaryTab';
import { ExportModal } from './components/ExportModal';
import { IntelliAnalystDrawer } from './components/IntelliAnalystDrawer';

function DashboardContent() {
  const { activeTab, setActiveTab, activeDataset } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isDevDrawerOpen, setIsDevDrawerOpen] = useState<boolean>(false);
  const [isBannerOpen, setIsBannerOpen] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans flex transition-colors selection:bg-indigo-500/30 selection:text-indigo-600 dark:selection:text-indigo-300">
      
      {/* Responsive Collapsible Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenDevDrawer={() => setIsDevDrawerOpen(true)}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Sticky Header with Navigation, Search, Theme Toggle, & Actions */}
        <Header
          activeTab={activeTab}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenExport={() => setIsExportOpen(true)}
          onOpenDevDrawer={() => setIsDevDrawerOpen(true)}
          isBannerOpen={isBannerOpen}
          onToggleBanner={() => setIsBannerOpen(!isBannerOpen)}
          onSearchSelect={(tabId) => setActiveTab(tabId)}
        />

        {/* Dynamic 3D Intelligence Welcome Banner */}
        <WelcomeBanner
          isOpen={isBannerOpen}
          onClose={() => setIsBannerOpen(false)}
          onNavigate={(tabId) => {
            setActiveTab(tabId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExploreData={() => {
            setActiveTab('import');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRunPipeline={() => {
            setActiveTab('pipeline');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Main Tab Content Canvas */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {activeTab === 'import' && <DataImportTab />}
          {activeTab === 'overview' && (
            <ExecutiveSummaryTab 
              onNavigate={(tabId) => setActiveTab(tabId)} 
              onOpenDevDrawer={() => setIsDevDrawerOpen(true)}
            />
          )}
          {activeTab === 'customers' && <CustomerIntelligenceTab />}
          {activeTab === 'products' && <ProductPerformanceTab />}
          {activeTab === 'predictions' && <PredictionsTrendsTab />}
          {activeTab === 'explorer' && <DatasetExplorerTab />}
          {activeTab === 'quality' && <DataQualityAuditTab />}
          {activeTab === 'schema' && <SchemaERDTab />}
          {activeTab === 'profiling' && <ExploratoryProfilingTab />}
          {activeTab === 'pipeline' && <PipelineRunnerTab />}
          {activeTab === 'docs' && <DataDictionaryTab />}
        </main>

        {/* Refined Bento Footer */}
        <footer className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 py-6 mt-12 text-xs transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-200">IntelliCart Analytics</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>Active Source: {activeDataset.fileName}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {activeDataset.cleanedRowCount.toLocaleString()} Rows Cleaned &amp; Validated
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>{activeDataset.qualityScore}% Quality Score</span>
            </div>
          </div>
        </footer>

      </div>

      {/* Slide-over Developer DDL & Contract Inspector */}
      <DeveloperDrawer
        isOpen={isDevDrawerOpen}
        onClose={() => setIsDevDrawerOpen(false)}
      />

      {/* Comprehensive CSV & JSON Export Modal */}
      <ExportModal 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
      />

      {/* Grounded IntelliAnalyst AI Chat Assistant */}
      <IntelliAnalystDrawer />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <DashboardContent />
      </DataProvider>
    </ThemeProvider>
  );
}
