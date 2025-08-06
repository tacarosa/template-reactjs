import Alert from "../../components/alert/Alert";
import Input from "../../components/input/Input";
import LoadingLabel from "../../components/loading/LoadingLabel";
import LoadingSkeletonData from "../../components/loading/LoadingSkeletonData";

const ExamplePage = () => {
    return (
        <div className="w-screen max-w-screen min-h-screen px-10 pb-20">
            <div>
                <h1>Lorem ipsum dolor sit amet</h1>
                <h2>Lorem ipsum dolor sit amet</h2>
                <h3>Lorem ipsum dolor sit amet</h3>
                <h4>Lorem ipsum dolor sit amet</h4>
                <h5>Lorem ipsum dolor sit amet</h5>
                <h6>Lorem ipsum dolor sit amet</h6>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                </p>
            </div>
            <div className="flex gap-2 pt-4">
                {/* Contoh yang langsung hilang */}
                <Alert
                    type="success"
                    message="Ini adalah contoh alert success"
                />
                <Alert
                    type="warning"
                    message="Ini adalah contoh alert warning"
                />
                <Alert type="error" message="Ini adalah contoh alert error message" />

                <Alert message="Ini adalah contoh alert default" />
                {/* Contoh yang absolue  */}
                <Alert
                    type="success"
                    message="Ini adalah contoh alert success"
                    absolute={false}
                />
                <Alert
                    type="warning"
                    message="Ini adalah contoh alert warning"
                    absolute={false}
                />
                <Alert
                    type="error"
                    message="Ini adalah contoh alert error"
                    absolute={false}
                />

                <Alert
                    message="Ini adalah contoh alert default"
                    absolute={false}
                />
            </div>
            <div>
                <Input
                    id="nama"
                    value="" // masukkan state
                    onChange={(e) => console.log(e)}
                    placeholder="Masukkan Nama"
                    type="text"
                    error={false}
                    errorMessage="Salah"
                    labelText="Nama"
                    required={false}
                    disabled={true}
                />
                <Input
                    id="nama"
                    value="" // masukkan state
                    onChange={(e) => console.log(e.target.value)}
                    placeholder="Masukkan Nama"
                    type="text"
                    error={false}
                    errorMessage="Salah"
                    labelText="Nama"
                    required={true}
                />

                <Input
                    id="nama"
                    value="" // masukkan state
                    onChange={(e) => console.log(e)}
                    placeholder="Masukkan Nama"
                    type="text"
                    error={true}
                    errorMessage="Salah"
                    labelText="Nama"
                    required={true}
                />
                <Input
                    id="password"
                    value="" // masukkan state
                    onChange={(e) => console.log(e)}
                    placeholder="Masukkan password"
                    type="password"
                    error={false}
                    errorMessage="Salah"
                    labelText="Password"
                    required={true}
                />
                <div className="py-4">
                    <div className="bg-bsb-500 p-4">
                        <LoadingLabel />
                    </div>
                    <LoadingSkeletonData />
                </div>
            </div>
        </div>
    );
};

export default ExamplePage;
