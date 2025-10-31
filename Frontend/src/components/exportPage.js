import React, { useEffect } from "react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import { useGlobalContext } from "../Context/UserContext";
import { customFetch } from "../utils/customFetch";

const ExportPage = () => {
  const { setTabSelected } = useGlobalContext();

  useEffect(() => {
    const executeExport = async () => {
      try {
        // Get the data
        const response = await customFetch.get("/getAllDetails");
        
        if (response.data.success && response.data.data && response.data.data.length > 0) {
          const workbook = new ExcelJS.Workbook();
          const worksheet = workbook.addWorksheet("Projects");

          // Define columns
          worksheet.columns = [
            { header: "Emp Name", key: "emp_name", width: 28 },
            { header: "Type", key: "type", width: 18 },
            { header: "Description", key: "description", width: 60 },
            { header: "Attached Documents", key: "attached_documents", width: 35 },
            { header: "Status", key: "status", width: 18 }
          ];

          // Add data rows with hyperlinks
          response.data.data.forEach((item, index) => {
            let formattedStatus = item.status === "InProgress" ? "In Progress" : item.status;
            
            const row = worksheet.addRow({
              emp_name: item.emp_name || "-",
              type: item.type || "-",
              description: item.description || "-",
              attached_documents: item.attached_documents || "-",
              status: formattedStatus
            });

            // ===== ADD HYPERLINKS FOR ATTACHED DOCUMENTS =====
            const documentsCell = row.getCell(4); // 4th column is "Attached Documents"
            
            if (item.attached_documents && item.attached_documents !== "-" && item.attached_documents !== "No documents") {
              // Check if it's a valid file path/URL
              const documentPath = item.attached_documents;
              
              // Create hyperlink
              documentsCell.value = {
                text: 'View Document', // Text to display
                hyperlink: documentPath // The actual link
              };
              
              // Style the hyperlink
              documentsCell.font = {
                color: { argb: 'FF0000FF' }, // Blue color for links
                underline: true,
                size: 11,
                name: "Calibri"
              };
            } else {
              // No documents - keep normal styling
              documentsCell.value = "No documents";
              documentsCell.font = {
                color: { argb: "FF666666" },
                size: 11,
                name: "Calibri",
                italic: true
              };
            }
          });

          // ===== PROFESSIONAL STYLING =====
          
          // Header styling with your specified color #7565B5
          const headerRow = worksheet.getRow(1);
          headerRow.eachCell((cell) => {
            cell.font = { 
              bold: true, 
              color: { argb: "FFFFFFFF" }, // White text
              size: 12,
              name: "Calibri"
            };
            cell.alignment = { 
              horizontal: "center", 
              vertical: "middle",
              wrapText: true 
            };
            cell.fill = { 
              type: "pattern", 
              pattern: "solid", 
              fgColor: { argb: "FF7565B5" } // Your color #7565B5
            };
            cell.border = {
              top: { style: "thin", color: { argb: "FF5D4A99" } }, // Darker border
              left: { style: "thin", color: { argb: "FF5D4A99" } },
              bottom: { style: "thin", color: { argb: "FF5D4A99" } },
              right: { style: "thin", color: { argb: "FF5D4A99" } },
            };
          });

          // Data rows styling
          worksheet.eachRow((row, rowNumber) => {
            if (rowNumber !== 1) {
              row.eachCell((cell) => {
                // Skip hyperlink cells (they already have their own styling)
                if (cell.col !== 4 || !cell.value?.hyperlink) {
                  cell.font = {
                    size: 11,
                    name: "Calibri",
                    color: { argb: "FF333333" } // Professional dark gray text
                  };
                }
                
                cell.alignment = { 
                  vertical: "middle", 
                  wrapText: true,
                  horizontal: "left"
                };
                cell.border = {
                  top: { style: "thin", color: { argb: "FFE0E0E0" } }, // Light gray borders
                  left: { style: "thin", color: { argb: "FFE0E0E0" } },
                  bottom: { style: "thin", color: { argb: "FFE0E0E0" } },
                  right: { style: "thin", color: { argb: "FFE0E0E0" } },
                };
                
                // Alternate row coloring for better readability
                if (rowNumber % 2 === 0) {
                  cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: "FFF8F9FA" }, // Very light gray
                  };
                } else {
                  cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: "FFFFFFFF" }, // White
                  };
                }

                // Professional status column styling
                if (cell.col === 5) { // Status column
                  if (cell.value === "Accepted") {
                    cell.font = { 
                      color: { argb: "FF107C10" }, // Professional green
                      bold: true,
                      size: 11,
                      name: "Calibri"
                    };
                    cell.fill = {
                      type: "pattern",
                      pattern: "solid",
                      fgColor: { argb: "FFE7F6E7" }, // Light green background
                    };
                  } else if (cell.value === "In Progress") {
                    cell.font = { 
                      color: { argb: "FF0078D4" }, // Professional blue
                      bold: true,
                      size: 11,
                      name: "Calibri"
                    };
                    cell.fill = {
                      type: "pattern",
                      pattern: "solid",
                      fgColor: { argb: "FFE3F2FD" }, // Light blue background
                    };
                  }
                }

                // Professional type column styling
                if (cell.col === 2) { // Type column
                  if (cell.value === "Automation") {
                    cell.font = { 
                      color: { argb: "FF8E44AD" }, // Professional purple
                      bold: true,
                      size: 11,
                      name: "Calibri"
                    };
                  } else if (cell.value === "Innovation") {
                    cell.font = { 
                      color: { argb: "FFE74C3C" }, // Professional red
                      bold: true,
                      size: 11,
                      name: "Calibri"
                    };
                  } else if (cell.value === "Enthusiast") {
                    cell.font = { 
                      color: { argb: "FFF39C12" }, // Professional orange
                      bold: true,
                      size: 11,
                      name: "Calibri"
                    };
                  }
                }

                // Professional styling for description column
                if (cell.col === 3) { // Description column
                  cell.font = {
                    color: { argb: "FF555555" }, // Medium gray for better readability
                    size: 11,
                    name: "Calibri"
                  };
                }
              });
            }
          });

          // Auto-fit columns for perfect appearance
          worksheet.columns.forEach(column => {
            let maxLength = 0;
            column.eachCell({ includeEmpty: true }, (cell) => {
              // For hyperlink cells, use the display text length
              const cellValue = cell.value?.text || cell.value;
              const columnLength = cellValue ? cellValue.toString().length : 10;
              if (columnLength > maxLength) {
                maxLength = columnLength;
              }
            });
            // Set reasonable column widths
            column.width = Math.min(Math.max(maxLength + 3, 12), 65);
          });

          // Set print area and page setup for professional printing
          worksheet.pageSetup = {
            orientation: 'landscape',
            fitToPage: true,
            fitToWidth: 1,
            fitToHeight: 0,
            paperSize: 9 // A4
          };

          // Freeze header row for better navigation
          worksheet.views = [
            { state: 'frozen', xSplit: 0, ySplit: 1, activeCell: 'A2' }
          ];

          // Download
          const buffer = await workbook.xlsx.writeBuffer();
          const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          
          // Professional file naming
          saveAs(blob, `A2I_Projects_Export_${dayjs().format('DD_MMM_YYYY_HHmm')}.xlsx`);
        }
      } catch (error) {
        console.error('Export failed:', error);
      } finally {
        // Always redirect back to Create Type
        setTabSelected("Create Type");
      }
    };

    executeExport();
  }, [setTabSelected]);

  // Show minimal loading indicator
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#7565B5] mx-auto mb-4"></div>
        <p className="text-gray-600 text-sm">Preparing professional Excel report...</p>
      </div>
    </div>
  );
};

export default ExportPage;