require([
    "esri/config",
    "esri/Map",
    "esri/views/MapView",
    "esri/layers/FeatureLayer",
    "esri/renderers/SimpleRenderer",
    "esri/PopupTemplate",
    "esri/widgets/Search",
    "esri/widgets/LayerList",
    "esri/widgets/Home",
    "esri/widgets/Fullscreen",
    "esri/widgets/Zoom"
],
    (esriConfig, Map, MapView, FeatureLayer, SimpleRenderer, PopupTemplate, Search, LayerList, Home, Fullscreen) => {

        const map = new Map({
            basemap: "streets-navigation-vector"
            //layers: [gardensLayer, farmsLayer, farmersMarketLayer, foodBanksLayer, compostLayer]
        });

        const view = new MapView({
            container: "viewDiv",
            map: map,
            zoom: 8,
            center: [-111.999999, 33.187204] // longitude, latitude
            //center: [-111.999999, 33.387204] // longitude, latitude
        });
        view.ui.move("zoom", "top-right");

        const homeButton = new Home({
            view: view
        });

        const gardenMarkerRenderer = {
            "type": "simple",
            "symbol": {
                "type": "picture-marker",
                // "url": "green-icon.png",
                "url": "lettuce.png",
                "width": "30px",
                "height": "30px"
            }
        };

        const farmersMarketMarkerRenderer = {
            "type": "simple",
            "symbol": {
                "type": "picture-marker",
                // "url": "purple-marker.png",
                "url": "Strawberry.png",
                "width": "30px",
                "height": "30px"
            }
        };

        const farmsMarkerRenderer = {
            "type": "simple",
            "symbol": {
                "type": "picture-marker",
                // "url": "orangeMarker.png",
                "url": "carrot.png",
                "width": "30px",
                "height": "30px"
            }
        };

        const foodBanksMarkerRenderer = {
            "type": "simple",
            "symbol": {
                "type": "picture-marker",
                // "url": "blueMarker.png",
                "url": "Grapes.png",
                "width": "30px",
                "height": "30px"
            }
        };

        const compostMarkerRenderer = {
            "type": "simple",
            "symbol": {
                "type": "picture-marker",
                // "url": "brownMarker.png",
                "url": "Shovel.png",
                "width": "30px",
                "height": "30px"
            }
        };

        // popup template for community gardens
        const gardenPopupTemplate = {
            title: "{Name}",
            content: "<b>Address:</b> {Address}<br><br><a href={Website} target=_blank><b>Visit Website</b></a><br><br><b>Volunteer Hours:</b> {Hours}<br><br><b>Contact:</b> {Contact}<br><br><b>Description:</b> {Description}<br><br><b>Available Produce:</b><br> {Produce}"
        };

        // popup template for farmers markets
        const FMPopupTemplate = {
            title: "{Name}",
            content: "<b>Address:</b> {Address}<br><br><a href={Website} target=_blank><b>Visit Website</b></a><br><br><b>Volunteer Hours:</b> {Hours}<br><br><b>Contact:</b> {Contact}<br><br><b>Description:</b> {Description}"
        };

        // compost collection sites layer
        const compostLayer = new FeatureLayer({
            url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Compost_Sites_for_ArcGIS_Map_view/FeatureServer",
            renderer: compostMarkerRenderer,
            popupTemplate: FMPopupTemplate,
            title: "Compost Collection"
        });
        // add the layer to the map
        map.add(compostLayer);

        // food banks layer
        const foodBanksLayer = new FeatureLayer({
            url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Food_Banks_for_ArcGIS_Map_view/FeatureServer",
            renderer: foodBanksMarkerRenderer,
            popupTemplate: FMPopupTemplate,
            title: "Food Banks"
        });
        // add the layer to the map
        map.add(foodBanksLayer);

        // farmers market layer
        const farmersMarketLayer = new FeatureLayer({
            url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Farmers_Markets_view/FeatureServer",
            renderer: farmersMarketMarkerRenderer,
            popupTemplate: FMPopupTemplate,
            title: "Farmers Markets"
        });
        // add the layer to the map
        map.add(farmersMarketLayer);

        // local farms layer
        const farmsLayer = new FeatureLayer({
            url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Local_Farms_view/FeatureServer",
            renderer: farmsMarkerRenderer,
            popupTemplate: gardenPopupTemplate,
            title: "Local Farms"
        });
        // add the layer to the map
        map.add(farmsLayer);

        // community gardens layer
        const gardensLayer = new FeatureLayer({
            url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Community_Gardens_view/FeatureServer",
            renderer: gardenMarkerRenderer,
            popupTemplate: gardenPopupTemplate,
            title: "Community Gardens",
            editingEnabled: true
        });
        // add the layer to the map
        map.add(gardensLayer);

        const addressSearch = new Search({
            view: view
        });
        view.ui.add(addressSearch, {
            position: "top-left"
        });

        // search widget for searching each site layer by name or address
        const searchBySiteName = new Search({
            view: view,
            allPlaceholder: "Search by site name",
            includeDefaultSources: false,
            sources: [{
                layer: gardensLayer,
                searchFields: ["Name", "Address"],
                displayField: "Name",
                exactMatch: false,
                outFields: ["*"],
                popupEnabled: true
            },
            {
                layer: farmsLayer,
                searchFields: ["Name", "Address"],
                displayField: "Name",
                exactMatch: false,
                outFields: ["*"],
                popupEnabled: true
            },
            {
                layer: farmersMarketLayer,
                searchFields: ["Name", "Address"],
                displayField: "Name",
                exactMatch: false,
                outFields: ["*"],
                popupEnabled: true
            },
            {
                layer: foodBanksLayer,
                searchFields: ["Name", "Address"],
                displayField: "Name",
                exactMatch: false,
                outFields: ["*"],
                popupEnabled: true
            },
            {
                layer: compostLayer,
                searchFields: ["Name", "Address"],
                displayField: "Name",
                exactMatch: false,
                outFields: ["*"],
                popupEnabled: true
            }
            ]
        });
        view.ui.add(searchBySiteName, {
            position: "top-left"
        })

        async function searchProduce() {
            const searchTerm = document.getElementById("produceInput").value;

            // Hide other layers
            farmersMarketLayer.visible = false;
            foodBanksLayer.visible = false;
            compostLayer.visible = false;

            if (searchTerm.trim() !== "") {
                gardensLayer.definitionExpression = `Produce LIKE '%${searchTerm}%'`;
                farmsLayer.definitionExpression = `Produce LIKE '%${searchTerm}%'`;

                const gardensQuery = gardensLayer.createQuery();
                gardensQuery.where = gardensLayer.definitionExpression;

                const farmsQuery = farmsLayer.createQuery();
                farmsQuery.where = farmsLayer.definitionExpression;

                const gardensResults = await gardensLayer.queryFeatures(gardensQuery);
                const farmsResults = await farmsLayer.queryFeatures(farmsQuery);

                const hasResults = gardensResults.features.length > 0 || farmsResults.features.length > 0;
                if (hasResults) {
                    gardensLayer.visible = gardensResults.features.length > 0;
                    farmsLayer.visible = farmsResults.features.length > 0;
                }
                else {
                    alert("No matching produce found.");
                    // Reset layers if no results are found
                    gardensLayer.definitionExpression = null;
                    farmsLayer.definitionExpression = null;
                    gardensLayer.visible = true;
                    farmsLayer.visible = true;
                    farmersMarketLayer.visible = true;
                    foodBanksLayer.visible = true;
                    compostLayer.visible = true;
                }

            } else {
                alert("Produce search input is empty.");
                // Clear the filters if no search term is provided
                gardensLayer.definitionExpression = null;
                farmsLayer.definitionExpression = null;
                gardensLayer.visible = true;
                farmsLayer.visible = true;
                farmersMarketLayer.visible = true;
                foodBanksLayer.visible = true;
                compostLayer.visible = true;
            }
        }

        document.getElementById("produceSearch-Button").addEventListener("click", searchProduce);
        document.getElementById("produceInput").addEventListener("keypress", (event) => {
            if (event.key === "Enter") {
                searchProduce();
            }
        });

        document.getElementById("produceClear-Button").addEventListener("click", () => {
            //Clear the input
            document.getElementById("produceInput").value = "";

            // Clear the definition expressions for the layers
            gardensLayer.definitionExpression = null;
            farmsLayer.definitionExpression = null;

            // Reset the visibility of the layers
            gardensLayer.visible = true;
            farmsLayer.visible = true;
            farmersMarketLayer.visible = true;
            foodBanksLayer.visible = true;
            compostLayer.visible = true;
        });

        //LayerList widget
        view.when(() => {
            const layerList = new LayerList({
                view: view,
                listItemCreatedFunction: (event) => {
                    const item = event.item;
                    item.panel = {
                        content: "legend",
                        open: false
                    };
                }
            });
            view.ui.add(layerList, "top-left");
        });

        //LayerList widget
        // view.when(() => {
        //     const layerList = new LayerList({
        //         view: view
        //     });
        //     view.ui.add(layerList, "top-left");
        // }); 

        // Fullscreen widget
        fullscreen = new Fullscreen({
            view: view
        });
        view.ui.add(fullscreen, "top-right");;

        view.ui.add(homeButton, "top-right");

        // Buttons
        document.getElementById("produceButton").addEventListener("click", () => {
            document.getElementById("producePopup").style.display = "flex";
        });

        document.getElementById("profileEditButton").addEventListener("click", () => {
            window.open("https://docs.google.com/forms/d/e/1FAIpQLSfqPwCAI4Mzv76Y-T1qkibeJAX9C73Klmfj9hOORhUdDzL0Rw/viewform?usp=preview");
        });

        document.getElementById("newSiteButton").addEventListener("click", () => {
            window.open("https://docs.google.com/forms/d/e/1FAIpQLSfAeA8WzHOEPZ-Wi04f8yTwhQoeJuPxn7m9euEdPLvV0L_rrg/viewform?usp=header");
        });

        document.getElementById("removeSiteButton").addEventListener("click", () => {
            window.open("https://docs.google.com/forms/d/e/1FAIpQLScGjlvn5xiSvJo_XChdjwH0pqtT0Ny0ypDN3zIn49xBwKQr7A/viewform?usp=header");
        });


        // Produce Form:

        // Produce form close button & clear the form
        document.querySelector(".close-btn").addEventListener("click", () => {
            document.getElementById("producePopup").style.display = "none";
            document.getElementById("siteIDInput").value = "";
            document.getElementById("newProduce").value = "";
            document.getElementById("produceForm").style.display = "none";
        });

        // const gardensTestLayer = new FeatureLayer({
        //     url: "https://services3.arcgis.com/0OPQIK59PJJqLK0A/arcgis/rest/services/Gardens_for_ArcGIS_Map_survey_testing_view/FeatureServer",
        //     editingEnabled: true
        // });

        document.getElementById("lookupBtn").addEventListener("click", async () => {
            const SiteID = document.getElementById("siteIDInput").value;
            const selectedLayer = document.getElementById("layerSelect").value;

            const layers = {
                gardensLayer: gardensLayer,
                farmsLayer: farmsLayer
            };

            const layerToQuery = layers[selectedLayer];

            const query = layerToQuery.createQuery();
            query.where = `Site_ID = '${SiteID}'`;
            query.returnGeometry = false;
            query.outFields = ["FID", "Name", "Produce"];

            const results = await layerToQuery.queryFeatures(query);
            //console.log("Query:", query);

            if (results.features.length > 0) {
                const record = results.features[0];
                const currentProduce = record.attributes.Produce;
                const siteName = record.attributes.Name;

                document.getElementById("email").textContent = ""; // hide the email message once the user enters a correct site ID
                document.getElementById("siteName").textContent = siteName;
                document.getElementById("newProduce").value = currentProduce;
                document.getElementById("produceForm").style.display = "block";

                document.getElementById("updateBtn").addEventListener("click", async () => {
                    const newProduce = document.getElementById("newProduce").value;
                    const updateFeature = {
                        attributes: {
                            FID: record.attributes.FID,
                            Produce: newProduce
                        }
                    }

                    try {
                        const result = await layerToQuery.applyEdits({
                            updateFeatures: [updateFeature]
                        });

                        const updateResult = result.updateFeatureResults[0];

                        if (updateResult.error == null) {
                            alert("Produce updated successfully!");
                        }
                        else {
                            alert("Failed to update produce. Please try again.");
                            console.error(result.updateFeatureResults[0].error);
                        }
                    } catch (error) {
                        alert("Error updating produce: " + error.message);
                    }
                });
            }
            else {
                alert("No record found for the given Site ID.");
                document.getElementById("produceForm").style.display = "none";
            }
        });
    });


// initialize the hamburger menu
document.addEventListener('DOMContentLoaded', function () {
    const hamburgerButton = document.querySelector('.navbar-toggle');
    const navbarLinks = document.querySelector('.navbar-links');

    if (hamburgerButton) {
        hamburgerButton.addEventListener('click', () => {
            hamburgerButton.classList.toggle('active');
            navbarLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const menuLinks = document.querySelectorAll('.navbar-links li a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerButton.classList.remove('active');
                navbarLinks.classList.remove('active');
            });
        });
    }
});