from fastapi import APIRouter,  Body
from typing import Optional
from ....config import get_settings
from .deps import CurrentUser, get_db
from fastapi.responses import StreamingResponse
import logging
import io
import csv

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/export", tags=["Churn-Prediction-Export"])
settings = get_settings()

@router.post("/export_table")
async def export_data(
        current_user: CurrentUser,
        data=Body(...),
        file_name: str = Body(...),
        random_str: Optional[str] = Body(None),
):
    """
    Export tabular data as a CSV file.

    This endpoint generates a CSV file from the provided JSON data
    and returns it as a downloadable file.

    Request Body
    ------------
    data : dict | list[dict] (required)
        The data to be exported.
        - If a dictionary is provided, it will be converted into a single-row CSV.
        - If a list of dictionaries is provided, each dictionary represents a row.
        - All dictionaries must share the same keys (used as CSV headers).

    file_name : str (required)
        Name of the output CSV file (e.g., "report.csv").

    random_str : str (optional)
        Optional identifier that can be used for tracking,
        logging, or generating unique file references.

    Returns
    -------
    StreamingResponse
        Returns a downloadable CSV file with:
            - Content-Type: text/csv
            - Content-Disposition header for file attachment

    Error Responses
    ---------------
    400 Bad Request
        Returned when the provided data is not a dictionary
        or a list of dictionaries.

    500 Internal Server Error
        Returned when CSV generation fails.

    Notes
    -----
    - Requires authenticated user.
    - CSV headers are automatically derived from dictionary keys.
    - The file is generated in memory and streamed as a response.
    - Ensure consistent keys across all records for proper CSV formatting.
    """

    try:
        file_name = file_name

        if isinstance(data, list) and all(isinstance(i, dict) for i in data):
            # If it's a list of dictionaries, use the keys from the first dictionary as the fieldnames

            fieldnames = data[0].keys()

        elif isinstance(data, dict):
            # If it's a single dictionary, use its keys as the fieldnames

            fieldnames = data.keys()
            # Convert the single dictionary into a list for consistency
            data = [data]
        else:
            raise ValueError(
                "Data must be either a dictionary or a list of dictionaries."
            )
            # Create CSV output in memory
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(data)

        # Rewind the buffer to the beginning
        output.seek(0)

        # Return the CSV as a StreamingResponse
        return StreamingResponse(
            output,
            media_type="text/csv",
            headers={"Content-Disposition": f'attachment; filename="{file_name}"'},
        )

    except Exception as e:
        print("Error exporting issues to CSV:", str(e))
        return {
            "status": 500,
            "message": "Failed To export to csv",
            "error": str(e),
        }, 500